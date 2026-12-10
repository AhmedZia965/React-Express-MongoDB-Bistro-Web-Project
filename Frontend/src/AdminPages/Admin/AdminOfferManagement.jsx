
import '../Admin/OfferManagement.css'
import { useState, useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useLanguage } from '../../Context/LanguageContext.jsx'

import {
  getOffersAxiosFunction,
  addOfferAxiosFunction,
  deleteOfferAxiosFunction
} from '../../Services/AdminApi.js'

const offerSchema = z.object({

  name: z.string()
    .trim()
    .min(3, 'Offer name must have at least 3 characters')
    .max(60, 'Offer name cannot exceed 60 characters'),

  description: z.string()
    .trim()
    .min(10, 'Description must have at least 10 characters')
    .max(300, 'Description cannot exceed 300 characters'),

  discount: z.string()
    .trim()
    .min(1, 'Discount is required')
    .refine(value => {
      return /^\d+$/.test(value) &&
        Number(value) >= 1 &&
        Number(value) <= 100
    }, 'Discount must be a whole number from 1 to 100'),

  status: z.enum(['Active', 'Inactive'])

})

const emptyOffer = {
  name: '',
  description: '',
  discount: '',
  status: 'Active'
}

function AdminOfferManagement() {

  const { language } = useLanguage()
  const { offers, setOffers } = useOutletContext()

  const t = (en, ar) => (language === 'EN' ? en : ar)

  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(offerSchema),
    defaultValues: emptyOffer,
    mode: 'onBlur'
  })

  // ================= GET ALL OFFERS =================

  useEffect(() => {

    getOffersAxiosFunction()
      .then((response) => {
        setOffers(response.data)
      })
      .catch((error) => {
        console.log('Error fetching offers:', error)
      })

  }, [setOffers])

  // ================= ADD OFFER =================

  function handleOfferSubmit(data) {

    const newOffer = {
      name: data.name.trim(),
      description: data.description.trim(),
      discount: Number(data.discount),
      status: data.status
    }

    setLoading(true)

    addOfferAxiosFunction(newOffer)
      .then((response) => {

        setOffers((previousOffers) => [
          ...previousOffers,
          response.data.offer
        ])

        reset(emptyOffer)

      })
      .catch((error) => {

        console.log('Error adding offer:', error)

      })
      .finally(() => {
        setLoading(false)
      })

  }

  // ================= DELETE OFFER =================

  function handleDelete(offer) {

    if (
      window.confirm(
        t(
          'Are you sure you want to delete this offer?',
          'هل أنت متأكد أنك تريد حذف هذا العرض؟'
        )
      )
    ) {

      deleteOfferAxiosFunction(offer._id)
        .then(() => {

          setOffers((previousOffers) =>
            previousOffers.filter(
              (item) => item._id !== offer._id
            )
          )

        })
        .catch((error) => {

          console.log('Error deleting offer:', error)

        })

    }

  }

  const fieldError = (name) =>
    errors[name] && (
      <small className="text-danger d-block mt-1">
        {errors[name].message}
      </small>
    )

  return (

    <div className="admin-management-page">

      <div className="container">

        {/* Page Heading */}

        <div className="admin-management-heading text-center">

          <span>{t('ADMIN PORTAL', 'بوابة المسؤول')}</span>

          <h1>{t('Offers Management', 'إدارة العروض')}</h1>

          <p>
            {t(
              'Create and manage restaurant offers.',
              'إنشاء وإدارة عروض المطعم.'
            )}
          </p>

        </div>

        {/* Offer Form */}

        <div className="admin-management-form">

          <div className="d-flex justify-content-between align-items-center mb-4">

            <h2 className="mb-0">
              {t('Add New Offer', 'إضافة عرض جديد')}
            </h2>

          </div>

          <form onSubmit={handleSubmit(handleOfferSubmit)} >

            <div className="row g-3">

              {/* Offer Name */}

              <div className="col-md-6">

                <label>{t('Offer Name', 'اسم العرض')}</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder={t('Enter offer name', 'أدخل اسم العرض')}
                  {...register('name')}
                />

                {fieldError('name')}

              </div>

              {/* Discount */}

              <div className="col-md-3">

                <label>{t('Discount (%)', 'الخصم (%)')}</label>

                <input
                  type="number"
                  className="form-control"
                  placeholder="10"
                  min="1"
                  max="100"
                  {...register('discount')}
                />

                {fieldError('discount')}

              </div>

              {/* Status */}

              <div className="col-md-3">

                <label>{t('Status', 'الحالة')}</label>

                <select
                  className="form-control"
                  {...register('status')}
                >

                  <option value="Active">
                    {t('Active', 'نشط')}
                  </option>

                  <option value="Inactive">
                    {t('Inactive', 'غير نشط')}
                  </option>

                </select>

                {fieldError('status')}

              </div>

              {/* Description */}

              <div className="col-12">

                <label>{t('Description', 'الوصف')}</label>

                <textarea
                  className="form-control"
                  rows="3"
                  placeholder={t(
                    'Enter offer description',
                    'أدخل وصف العرض'
                  )}
                  {...register('description')}
                ></textarea>

                {fieldError('description')}

              </div>

            </div>

            {/* Form Button */}

            <div className="mt-4">

              <button
                type="submit"
                className="admin-management-btn"
                disabled={loading}
              >

                <i className="bi bi-plus-circle me-2"></i>

                {loading
                  ? t('Adding...', 'جاري الإضافة...')
                  : t('Add Offer', 'إضافة عرض')}

              </button>

            </div>

          </form>

        </div>

        {/* Offers Table */}

        <div className="admin-management-table">

          <div className="d-flex justify-content-between align-items-center mb-4">

            <h2 className="mb-0">
              {t('Current Offers', 'العروض الحالية')}
            </h2>

            <span className="admin-offer-count">

              {offers.length}{' '}

              {language === 'EN'
                ? offers.length === 1 ? 'Offer' : 'Offers'
                : 'عروض'}

            </span>

          </div>

          <div className="table-responsive">

            <table className="table table-dark table-hover align-middle">

              <thead>

                <tr>
                  <th>{t('Offer Name', 'اسم العرض')}</th>
                  <th>{t('Description', 'الوصف')}</th>
                  <th>{t('Discount', 'الخصم')}</th>
                  <th>{t('Status', 'الحالة')}</th>
                  <th>{t('Actions', 'الإجراءات')}</th>
                </tr>

              </thead>

              <tbody>

                {offers.length === 0 ? (

                  <tr>

                    <td colSpan="5" className="text-center">

                      <div className="admin-management-empty">

                        <div className="admin-empty-icon">
                          <i className="bi bi-tags"></i>
                        </div>

                        <h3>
                          {t('No Offers Yet', 'لا توجد عروض بعد')}
                        </h3>

                        <p>
                          {t(
                            'Add an offer using the form above.',
                            'أضف عرضاً باستخدام النموذج أعلاه.'
                          )}
                        </p>

                      </div>

                    </td>

                  </tr>

                ) : (

                  offers.map((offer) => (

                    <tr key={offer._id}>

                      <td>
                        <strong>{offer.name}</strong>
                      </td>

                      <td>{offer.description}</td>

                      <td>
                        <span className="admin-discount-badge">
                          {offer.discount}%
                        </span>
                      </td>

                      <td>

                        <span
                          className={
                            offer.status === 'Active'
                              ? 'admin-status-active'
                              : 'admin-status-inactive'
                          }
                        >

                          <i
                            className={
                              offer.status === 'Active'
                                ? 'bi bi-check-circle me-1'
                                : 'bi bi-x-circle me-1'
                            }
                          ></i>

                          {offer.status === 'Active'
                            ? t('Active', 'نشط')
                            : t('Inactive', 'غير نشط')}

                        </span>

                      </td>

                      <td>

                        <button
                          type="button"
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(offer)}
                          title={t('Delete Offer', 'حذف العرض')}
                        >
                          <i className="bi bi-trash"></i>
                        </button>

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>

  )

}

export default AdminOfferManagement
