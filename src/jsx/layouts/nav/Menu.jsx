// Menu.js
export const AdminMenu = [
    {
        title: 'Dashboard',
        classsChange: 'mm-collapse',
        iconStyle: <i className="material-symbols-outlined">home</i>,
        content: [
            {
                title: 'Dashboard Light',
                to: 'dashboard',
            },
            {
                title: 'Dashboard Dark',
                to: 'dashboard-dark',
            },
            {
                title: 'Finance',
                to: 'finance',
            },

        ],
    },
    {
        title: 'Assessments',
        classsChange: 'mm-collapse',
        iconStyle: <i className="material-symbols-outlined">school</i>,
        content: [
            {
                title: 'Assessments category',
                to: 'admin/assessment/category/view',
            },
            {
                title: 'Assessments Items',
                to: 'admin/assessment/item/view',
            },
            {
                title: 'Assessment Attachments',
                to: 'admin/assessment/attachments/view',
            },

        ],
    },
    {
        title: 'Center',
        classsChange: 'mm-collapse',
        iconStyle: <i className="material-symbols-outlined">person</i>,
        content: [
            {
                title: 'Center Details',
                to: 'admin/center/view',
            },
        ],
    },
    {
        title: 'Admin',
        classsChange: 'mm-collapse',
        iconStyle: <i className="material-symbols-outlined">restaurant_menu</i>,
        content: [
            {
                title: 'Admin Details',
                to: 'admin/admin/view',
            },


        ],
    },
];

export const centerMenu = [
    {
        title: 'School',
        classsChange: 'mm-collapse',
        iconStyle: <i className="material-symbols-outlined">groups</i>,
        content: [
            { title: 'Add school', to: 'school/add' },
            { title: 'View school', to: 'school/view' },
        ],
    },
    {
        title: 'Batch',
        classsChange: 'mm-collapse',
        iconStyle: <i className="material-symbols-outlined">school</i>,
        content: [
            { title: 'Batch Details', to: 'center/batch/view' },
        ],
    },

    {
        title: 'Teacher',
        classsChange: 'mm-collapse',
        iconStyle: <i className="material-symbols-outlined">school</i>,
        content: [
            { title: 'Teacher Details', to: 'center/teacher/view' },
        ],
    },
    {
        title: 'Admission',
        classsChange: 'mm-collapse',
        iconStyle: <i className="material-symbols-outlined">school</i>,
        content: [
            { title: 'Admission Details', to: 'center/admission/view' },
        ],
    },
];

export const TeacherMenu = [
    {
        title: 'Assessments',
        classsChange: 'mm-collapse',
        iconStyle: <i className="material-symbols-outlined">assignment</i>,
        content: [
            { title: 'My Assessments', to: 'teacher/assessments' },
            { title: 'Upload Marks', to: 'teacher/marks' },
        ],
    },
];
