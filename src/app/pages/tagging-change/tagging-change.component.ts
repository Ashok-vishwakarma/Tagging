import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule, FormGroup, FormBuilder } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { setAlternateWeakRefImpl } from '@angular/core/primitives/signals';

@Component({
  selector: 'app-tagging-change',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './tagging-change.component.html',
  styleUrl: './tagging-change.component.scss'
})
export class TaggingChangeComponent implements OnInit {

  TaggingDetails!: FormGroup;
  ScreenSize: boolean = true;


  Flag_CP_GPL_CP_ParentOption: boolean = false;
  FlagProprietorship: boolean = false
  FlagEmpanelledBrokerNameMatchFeild: boolean = false
  FlagReferral_LR: boolean = false

  Flag_Case1A_Booking: boolean = false;
  Flag_Case1A_Enq: boolean = false;
  Flag_Case1B_Booking_Enq: boolean = false;
  // Flag_Case1B_Enq: boolean = false;
  Flag_Case1C_Booking: boolean = false;
  Flag_Case1C_Enq: boolean = false;
  Flag_Case2A_Booking: boolean = false;
  Flag_Case2B_Enq: boolean = false;
  Flag_Case3A_Enq_Referral: boolean = false;
  Flag_Case3A_Enq_Loylaty: boolean = false;
  Flag_Case3A_Booking_Referral: boolean = false;
  Flag_Case3A_Booking_Loylaty: boolean = false;
  Flag_Case4A_Booking: boolean = false;
  Flag_Case4A_Enq: boolean = false;

  Flag_ViewPage: boolean = false






  private formBuilder = inject(FormBuilder);

  ngOnInit() {
    this.TaggingDetilasFormGroup()

  }


  TaggingDetilasFormGroup() {
    this.TaggingDetails = this.formBuilder.group({
      BookingDetails: this.formBuilder.group({


        BookingStatus: [''],
        TaggingChnageTo: [''],
        BrockerAccountNameMatchToD4U: [''],
        CPFirmProprietorship: [''],
        EnqID_Customer_Phno_Parent: [''],
        UnitNo_Customer_Phno_Parent: [''],
        CustomerType: ['']

      }),




      UnitNumber: [''],
      EnqId: [''],  //Enq ID On Phone no.
      EnqIDofBookedUnit: [''],
      CurrentBrokerAccount: [''],
      CurrentBrokerContact: [''],
      CP_GPLName: [''],
      RecommendedBrokerAccount: [''],
      RecommendedBrokerContact: [''],
      RecommendedSource: [''],
      BrokerAccountInAboveEnquiry: [''],
      BrokerAccountInBookedUnit: [''],
      BrokerContactInAboveEnquiry: [''],
      BrokerContactInAboveUnit: [''],
      BrokerAccountInAboveUnit: [''],
      SiteVisitDateEnquiry: [''],
      CorrespondingSiteVisitDate: [''],
      PrimaryContactInaboveEnquiry: [''],
      ApplicantsAboveBooking: [''],
      BookingThrough: [''],
      SiteVisitdateEnquirey: [''],
      SiteVisitdateBooking: [''],
      CurrentEnquiryType: [''],
      SiteVisitDate: [''],
      EnquiryTypeAboveBooking: [''],
      EnquiryTypeAboveEnquirey: [''],
      CorrespondingInSiteVisitDate: [''],
      WalkingSourceofReferral: [''],
      ReferrerName: [''],
      ReferrerProjectName: [''],
      ReferrerEmailName: [''],
      ReferrerPhone_PANName: [''],
      ReferrerCampany: [''],
      BookingDate: [''],
      RepurchasePhone_PANName: [''],
      RepurchaseEmail: [''],
      RepurchaseProjectName: [''],
      RepurchaseName: [''],
      Type_of_Repurchase: [''],
      ReasonforTaggingChange: [''],
      Justification_laterequest: [''],
      EnquiryPageDoc: [''],
      Shopact_GST_Udyam_DOC: [''],
      NOC_FOS_DOC: [''],
      SupportingDoc: [''],

    })
  }
  // EnqId ==  Flag_Case2A_Booking in temp user can insert number also
  Flag_UnitNo: boolean = false;
  Flag_EnquId: boolean = false

  TaggingViewPageCondition(feild: any) {
    debugger
    const value = this.TaggingDetails.get('BookingDetails.TaggingChnageTo')?.value
    const bookingStatusValue = this.TaggingDetails.get('BookingDetails.BookingStatus')?.value

    if (bookingStatusValue == '' && feild != 'Booking') {
      this.TaggingDetails.get('BookingDetails.TaggingChnageTo')?.setValue('default')
      return alert("please select Booking Feild First")
    }

    if (this.Flag_ViewPage == true) {
      this.Flag_ViewPage = false
      this.Flag_Case1A_Booking = false;
      this.Flag_Case1A_Enq = false;
      this.Flag_Case1B_Booking_Enq = false;
      this.Flag_Case1C_Booking = false;
      this.Flag_Case1C_Enq = false;
      this.Flag_Case2A_Booking = false;
      this.Flag_Case2B_Enq = false;
      this.FlagReferral_LR = false;
      this.Flag_Case3A_Enq_Referral = false;
      this.Flag_Case3A_Enq_Loylaty = false;
      this.Flag_Case3A_Booking_Referral = false;
      this.Flag_Case3A_Booking_Loylaty = false;
      this.Flag_Case4A_Enq = false;
      this.Flag_Case4A_Booking = false;
    }

    // FEILD added on booking response change

    if (bookingStatusValue == 'Yes' && feild == 'Booking') {
      this.Flag_UnitNo = true;
      this.Flag_EnquId = false;
    } else if (bookingStatusValue == 'No' && feild == 'Booking') {
      this.Flag_EnquId = true;
      this.Flag_UnitNo = false;
    }


    // For Parent Page Feild Option

    if (value == "CP_GPL-CP" && feild == 'Tagging') {
      this.FlagEmpanelledBrokerNameMatchFeild = true;
    } else if (value == "CP-CP" && feild == 'Tagging' && bookingStatusValue == 'Yes') {
      this.TaggingDetails.get('BookingDetails.CPFirmProprietorship')?.setValue('')
      this.TaggingDetails.get('BookingDetails.BrockerAccountNameMatchToD4U')?.setValue('')
      this.FlagEmpanelledBrokerNameMatchFeild = false;
      this.Flag_UnitNo = true;
      this.Flag_EnquId = false;
      this.FlagReferral_LR = false;

    }
    else if (value == "CP-CP" && feild == 'Tagging' && bookingStatusValue == 'No') {
      this.TaggingDetails.get('BookingDetails.CPFirmProprietorship')?.setValue('')
      this.TaggingDetails.get('BookingDetails.BrockerAccountNameMatchToD4U')?.setValue('')
      this.FlagEmpanelledBrokerNameMatchFeild = false;
      this.Flag_UnitNo = false;
      this.Flag_EnquId = true;
      this.FlagReferral_LR = false;
    }
    else if (value == "CP-Non_CP" && feild == 'Tagging') {
      this.TaggingDetails.get('BookingDetails.CPFirmProprietorship')?.setValue('')
      this.TaggingDetails.get('BookingDetails.BrockerAccountNameMatchToD4U')?.setValue('')
      this.FlagEmpanelledBrokerNameMatchFeild = false;
      // this.Flag_UnitNo = false;
      // this.Flag_EnquId = false; 
      this.FlagReferral_LR = true;
    }
    else if (value == "Non_CP-Cp" && feild == 'Tagging' && bookingStatusValue == 'Yes') {
      this.TaggingDetails.get('BookingDetails.CPFirmProprietorship')?.setValue('')
      this.TaggingDetails.get('BookingDetails.BrockerAccountNameMatchToD4U')?.setValue('')
      this.FlagEmpanelledBrokerNameMatchFeild = false;
      this.Flag_UnitNo = true;
      this.Flag_EnquId = false;
      this.FlagReferral_LR = false;
    }
    else if (value == "Non_CP-Cp" && feild == 'Tagging' && bookingStatusValue == 'No') {
      this.TaggingDetails.get('BookingDetails.CPFirmProprietorship')?.setValue('')
      this.TaggingDetails.get('BookingDetails.BrockerAccountNameMatchToD4U')?.setValue('')
      this.FlagEmpanelledBrokerNameMatchFeild = false;
      this.Flag_UnitNo = false;
      this.Flag_EnquId = true;
      this.FlagReferral_LR = false;
    }













  }


  subFeildsOption(feild: any) {
    const bookingStatusValue = this.TaggingDetails.get('BookingDetails.BookingStatus')?.value
    if (feild == 'Yes') {
      this.TaggingDetails.get('BookingDetails.CPFirmProprietorship')?.setValue('')
      this.FlagProprietorship = false
      // if (bookingStatusValue == 'Yes') {
      //   this.Flag_Case1A_Booking = true
      //   this.Flag_Case1A_Enq = false
      //   this.Flag_Case1B_Booking_Enq = false
      //   this.Flag_Case1C_Booking = false
      //   this.Flag_Case1C_Enq = false
      // } else if (bookingStatusValue == 'No') {
      //   this.Flag_Case1A_Enq = true
      //   this.Flag_Case1A_Booking = false
      //   this.Flag_Case1B_Booking_Enq = false
      //   this.Flag_Case1C_Booking = false
      //   this.Flag_Case1C_Enq = false

      // }
    } else if (feild == 'No') {
      this.FlagProprietorship = true;
      // this.Flag_Case1C_Booking = false
      // this.Flag_Case1A_Enq = false
      // this.Flag_Case1A_Booking = false
      // this.Flag_Case1B_Booking_Enq = false
      // this.Flag_Case1C_Enq = false
    }
  }

  subFeildsViewPageOption(feild: any) {
    const bookingStatusValue = this.TaggingDetails.get('BookingDetails.BookingStatus')?.value

    if (feild == 'Proprietorship_YES' && (bookingStatusValue == 'Yes' || bookingStatusValue == 'No')) {
      this.Flag_Case1B_Booking_Enq = true;
      this.Flag_Case1C_Enq = false;
      this.Flag_Case1C_Booking = false;
    }
    else if (feild == 'Proprietorship_No' && bookingStatusValue == 'No') {
      this.Flag_Case1C_Enq = true;
      this.Flag_Case1B_Booking_Enq = false;
      this.Flag_Case1C_Booking = false;
    }
    else if (feild == 'Proprietorship_No' && bookingStatusValue == 'Yes') {
      this.Flag_Case1C_Booking = true;
      this.Flag_Case1B_Booking_Enq = false;
      this.Flag_Case1C_Enq = false;
    }
  }




  activePage() {
    debugger
    const bookingStatusValue = this.TaggingDetails.get('BookingDetails.BookingStatus')?.value || 'no_value';
    const Taggingvalue = this.TaggingDetails.get('BookingDetails.TaggingChnageTo')?.value || 'no_value';
    const empanelledBroker = this.TaggingDetails.get('BookingDetails.BrockerAccountNameMatchToD4U')?.value || 'no_value';
    const CP_Firm = this.TaggingDetails.get('BookingDetails.CPFirmProprietorship')?.value || 'no_value';
    const CustomerType = this.TaggingDetails.get('BookingDetails.CustomerType')?.value || 'no_value';

    this.Flag_ViewPage = true;


    console.log(bookingStatusValue, Taggingvalue, empanelledBroker, CP_Firm)

    if (empanelledBroker == 'No' && CP_Firm == 'no_value') {
      return alert("please Select the Cp Firm")
    }

    // case 1A Booking and Enq
    if (bookingStatusValue == 'Yes' && Taggingvalue == 'CP_GPL-CP' && empanelledBroker == 'Yes' && CP_Firm == 'no_value') {
      this.Flag_Case1A_Booking = true;
      this.Flag_Case1A_Enq = false;
      this.Flag_Case1B_Booking_Enq = false;
      this.Flag_Case1C_Booking = false;
      this.Flag_Case1C_Enq = false;
      this.Flag_Case3A_Enq_Referral = false;
      this.Flag_Case3A_Enq_Loylaty = false;
      this.Flag_Case3A_Booking_Referral = false;
      this.Flag_Case3A_Booking_Loylaty = false;
      this.Flag_Case4A_Booking = false;
      this.Flag_Case4A_Enq = false;

    } else if (bookingStatusValue == 'No' && Taggingvalue == 'CP_GPL-CP' && empanelledBroker == 'Yes' && CP_Firm == 'no_value') {
      this.Flag_Case1A_Booking = false;
      this.Flag_Case1A_Enq = true;
      this.Flag_Case1B_Booking_Enq = false;
      this.Flag_Case1C_Booking = false;
      this.Flag_Case1C_Enq = false;
      this.Flag_Case3A_Enq_Referral = false;
      this.Flag_Case3A_Enq_Loylaty = false;
      this.Flag_Case3A_Booking_Referral = false;
      this.Flag_Case3A_Booking_Loylaty = false;
      this.Flag_Case4A_Booking = false;
      this.Flag_Case4A_Enq = false;
    }
    // case 1B Booking and Enq
    else if ((bookingStatusValue == 'Yes' || bookingStatusValue == 'No') && Taggingvalue == 'CP_GPL-CP' && empanelledBroker == 'No' && CP_Firm == 'Yes') {
      this.Flag_Case1A_Booking = false;
      this.Flag_Case1A_Enq = false;
      this.Flag_Case1B_Booking_Enq = true;
      this.Flag_Case1C_Booking = false;
      this.Flag_Case1C_Enq = false;
      this.Flag_Case3A_Enq_Referral = false;
      this.Flag_Case3A_Enq_Loylaty = false;
      this.Flag_Case3A_Booking_Referral = false;
      this.Flag_Case3A_Booking_Loylaty = false;
      this.Flag_Case4A_Booking = false;
      this.Flag_Case4A_Enq = false;
    }
    // case 1C Booking and Enq
    else if (bookingStatusValue == 'Yes' && Taggingvalue == 'CP_GPL-CP' && empanelledBroker == 'No' && CP_Firm == 'No') {
      this.Flag_Case1A_Booking = false;
      this.Flag_Case1A_Enq = false;
      this.Flag_Case1B_Booking_Enq = false;
      this.Flag_Case1C_Booking = true;
      this.Flag_Case1C_Enq = false;
      this.Flag_Case3A_Enq_Referral = false;
      this.Flag_Case3A_Enq_Loylaty = false;
      this.Flag_Case3A_Booking_Referral = false;
      this.Flag_Case3A_Booking_Loylaty = false;
      this.Flag_Case4A_Booking = false;
      this.Flag_Case4A_Enq = false;

    } else if (bookingStatusValue == 'No' && Taggingvalue == 'CP_GPL-CP' && empanelledBroker == 'No' && CP_Firm == 'No') {
      this.Flag_Case1A_Booking = false;
      this.Flag_Case1A_Enq = false;
      this.Flag_Case1B_Booking_Enq = false;
      this.Flag_Case1C_Booking = false;
      this.Flag_Case1C_Enq = true;
      this.Flag_Case3A_Enq_Referral = false;
      this.Flag_Case3A_Enq_Loylaty = false;
      this.Flag_Case3A_Booking_Referral = false;
      this.Flag_Case3A_Booking_Loylaty = false;
      this.Flag_Case4A_Booking = false;
      this.Flag_Case4A_Enq = false;
    }
    // case 2A,B Same For Both the Booking and Enq 
    else if (bookingStatusValue == 'Yes' && Taggingvalue == 'CP-CP') {
      this.Flag_Case1A_Booking = false;
      this.Flag_Case1A_Enq = false;
      this.Flag_Case1B_Booking_Enq = false;
      this.Flag_Case1C_Booking = false;
      this.Flag_Case1C_Enq = false;
      this.Flag_Case2A_Booking = true;
      this.Flag_Case2B_Enq = false;
      this.Flag_Case3A_Enq_Referral = false;
      this.Flag_Case3A_Enq_Loylaty = false;
      this.Flag_Case3A_Booking_Referral = false;
      this.Flag_Case3A_Booking_Loylaty = false;
      this.Flag_Case4A_Booking = false;
      this.Flag_Case4A_Enq = false;

    } else if (bookingStatusValue == 'No' && Taggingvalue == 'CP-CP') {
      this.Flag_Case1A_Booking = false;
      this.Flag_Case1A_Enq = false;
      this.Flag_Case1B_Booking_Enq = false;
      this.Flag_Case1C_Booking = false;
      this.Flag_Case1C_Enq = false;
      this.Flag_Case2A_Booking = false;
      this.Flag_Case2B_Enq = true;
      this.Flag_Case3A_Enq_Referral = false;
      this.Flag_Case3A_Enq_Loylaty = false;
      this.Flag_Case3A_Booking_Referral = false;
      this.Flag_Case3A_Booking_Loylaty = false;
      this.Flag_Case4A_Booking = false;
      this.Flag_Case4A_Enq = false;

    }

    // case 3A Booking  for both the refferral and loyalty
    else if (bookingStatusValue == 'Yes' && Taggingvalue == 'CP-Non_CP') {
      if (CustomerType == 'no_value') {
        return alert('select Customer Type First ')
      }
      this.Flag_Case1A_Booking = false;
      this.Flag_Case1A_Enq = false;
      this.Flag_Case1B_Booking_Enq = false;
      this.Flag_Case1C_Booking = false;
      this.Flag_Case1C_Enq = false;
      this.Flag_Case2A_Booking = false;
      this.Flag_Case2B_Enq = false;
      this.Flag_Case3A_Enq_Referral = false;
      this.Flag_Case3A_Enq_Loylaty = false;
      this.Flag_Case3A_Booking_Loylaty = false;
      this.Flag_Case3A_Booking_Referral = false;
      this.Flag_Case4A_Booking = false;
      this.Flag_Case4A_Enq = false;

      if (CustomerType == 'Referral') {
        this.Flag_Case3A_Booking_Referral = true;
        this.Flag_Case3A_Booking_Loylaty = false;
      } else if (CustomerType == 'Loyalty/Repurchase') {
        this.Flag_Case3A_Booking_Loylaty = true;
        this.Flag_Case3A_Booking_Referral = false;
      }

    }
    // case 3A Enquery  for both the refferral and loyalty
    else if (bookingStatusValue == 'No' && Taggingvalue == 'CP-Non_CP') {
      if (CustomerType == 'no_value') {
        return alert('select Customer Type First ')
      }

      this.Flag_Case1A_Booking = false;
      this.Flag_Case1A_Enq = false;
      this.Flag_Case1B_Booking_Enq = false;
      this.Flag_Case1C_Booking = false;
      this.Flag_Case1C_Enq = false;
      this.Flag_Case2A_Booking = false;
      this.Flag_Case2B_Enq = false;
      this.Flag_Case3A_Enq_Referral = false;
      this.Flag_Case3A_Enq_Loylaty = false;
      this.Flag_Case3A_Booking_Referral = false;
      this.Flag_Case3A_Booking_Loylaty = false;
      this.Flag_Case4A_Booking = false;
      this.Flag_Case4A_Enq = false;

      if (CustomerType == 'Referral') {
        this.Flag_Case3A_Enq_Referral = true;
        this.Flag_Case3A_Enq_Loylaty = false;
      } else if (CustomerType == 'Loyalty/Repurchase') {
        this.Flag_Case3A_Enq_Loylaty = true;
        this.Flag_Case3A_Enq_Referral = false;
      }


    }

    // Non_CP-Cp Booking page condition.
    else if (bookingStatusValue == 'Yes' && Taggingvalue == 'Non_CP-Cp') {
      this.Flag_Case4A_Booking = true;
      this.Flag_Case4A_Enq = false;
      this.Flag_Case1A_Booking = false;
      this.Flag_Case1A_Enq = false;
      this.Flag_Case1B_Booking_Enq = false;
      this.Flag_Case1C_Booking = false;
      this.Flag_Case1C_Enq = false;
      this.Flag_Case2A_Booking = false;
      this.Flag_Case2B_Enq = false;
      this.Flag_Case3A_Enq_Referral = false;
      this.Flag_Case3A_Enq_Loylaty = false;
      this.Flag_Case3A_Booking_Referral = false;
      this.Flag_Case3A_Booking_Loylaty = false;
    }
    // Non_CP-Cp Enquire page condition.
    else if (bookingStatusValue == 'No' && Taggingvalue == 'Non_CP-Cp') {
      this.Flag_Case4A_Enq = true;
      this.Flag_Case4A_Booking = false;
      this.Flag_Case1A_Booking = false;
      this.Flag_Case1A_Enq = false;
      this.Flag_Case1B_Booking_Enq = false;
      this.Flag_Case1C_Booking = false;
      this.Flag_Case1C_Enq = false;
      this.Flag_Case2A_Booking = false;
      this.Flag_Case2B_Enq = false;
      this.Flag_Case3A_Enq_Referral = false;
      this.Flag_Case3A_Enq_Loylaty = false;
      this.Flag_Case3A_Booking_Referral = false;
      this.Flag_Case3A_Booking_Loylaty = false;

    }




  }


  Taggingsubmit() {
    const allormvalue = this.TaggingDetails.get('BookingDetails')?.value


    const remainingform = Object.fromEntries(
      Object.entries(this.TaggingDetails.value).filter(([key, value]) => value !== "" && value !== null && value !== undefined)
    );
    console.log(allormvalue, this.TaggingDetails.value)
  }





}
