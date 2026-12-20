/* Επαναληπτικό quiz 1 — Γραμμικά συστήματα — Άλγεβρα Β΄, διαγώνισμα 7/1/2027
   Μόνο εκφωνήσεις, επιλογές και σχήματα. Οι σωστές απαντήσεις και οι εξηγήσεις βρίσκονται ΜΟΝΟ στο Google Apps Script.
   Παράγεται αυτόματα (build.py) — μην το διορθώνεις με το χέρι. */
window.QUIZZES = window.QUIZZES || {};
window.QUIZZES["epan-jan-systimata"] = {
 "id": "epan-jan-systimata",
 "title": "Επαναληπτικό quiz 1 — Γραμμικά συστήματα",
 "subtitle": "Για το διαγώνισμα της Πέμπτης 7/1",
 "opens": "2027-01-04T00:00:00+02:00",
 "sections": [
  {
   "title": "Θέμα Α — Πολλαπλής επιλογής",
   "intro": [],
   "groups": [
    {
     "title": "",
     "intro": [],
     "items": [
      {
       "id": "A1",
       "label": "1",
       "type": "choice",
       "stem": "Το ζεύγος \\((2,-1)\\) είναι λύση της εξίσωσης",
       "options": [
        "\\(3x-2y=4\\)",
        "\\(3x+2y=4\\)",
        "\\(2x+3y=4\\)",
        "\\(x-2y=0\\)"
       ]
      },
      {
       "id": "A2",
       "label": "2",
       "type": "choice",
       "stem": "Η εξίσωση \\(\\alpha x+\\beta y=\\gamma\\), με \\(\\alpha\\neq0\\) ή \\(\\beta\\neq0\\), παριστάνει γραφικά",
       "options": [
        "ευθεία.",
        "παραβολή.",
        "κύκλο.",
        "ένα μόνο σημείο."
       ]
      },
      {
       "id": "A3",
       "label": "3",
       "type": "choice",
       "stem": "Η ευθεία \\(2x-y=6\\) τέμνει τον άξονα \\(x^{\\prime}x\\) στο σημείο",
       "options": [
        "\\((0,-6)\\)",
        "\\((-3,0)\\)",
        "\\((3,0)\\)",
        "\\((6,0)\\)"
       ]
      },
      {
       "id": "A4",
       "label": "4",
       "type": "choice",
       "stem": "Για το σύστημα \\(\\begin{cases}2x+3y=7\\\\4x-y=7\\end{cases}\\) η ορίζουσα \\(D\\) είναι ίση με",
       "options": [
        "\\(10\\)",
        "\\(-10\\)",
        "\\(14\\)",
        "\\(-14\\)"
       ]
      },
      {
       "id": "A5",
       "label": "5",
       "type": "choice",
       "stem": "Αν για ένα γραμμικό σύστημα \\(2\\times2\\) ισχύει \\(D=0\\) και \\(D_x\\neq0\\), τότε το σύστημα",
       "options": [
        "έχει μοναδική λύση.",
        "είναι αδύνατο.",
        "έχει άπειρες λύσεις.",
        "έχει τη λύση \\((0,0)\\)."
       ]
      },
      {
       "id": "A6",
       "label": "6",
       "type": "choice",
       "stem": "Η λύση του συστήματος \\(\\begin{cases}x+y=5\\\\x-y=1\\end{cases}\\) είναι",
       "options": [
        "\\((3,2)\\)",
        "\\((2,3)\\)",
        "\\((4,1)\\)",
        "\\((3,-2)\\)"
       ]
      },
      {
       "id": "A7",
       "label": "7",
       "type": "choice",
       "stem": "Οι ευθείες \\(\\varepsilon_1:\\ y=2x+1\\) και \\(\\varepsilon_2:\\ y=2x-3\\)",
       "options": [
        "τέμνονται σε ένα μόνο σημείο.",
        "ταυτίζονται, άρα το σύστημα έχει άπειρες λύσεις.",
        "είναι παράλληλες, άρα το σύστημα των εξισώσεών τους είναι αδύνατο.",
        "τέμνονται στο σημείο \\((1,3)\\)."
       ]
      },
      {
       "id": "A8",
       "label": "8",
       "type": "choice",
       "stem": "Αν για ένα σύστημα ισχύει \\(D=5\\), \\(D_x=10\\) και \\(D_y=-15\\), η λύση του είναι",
       "options": [
        "\\((10,-15)\\)",
        "\\(\\left(\\tfrac12,-\\tfrac13\\right)\\)",
        "\\((-3,2)\\)",
        "\\((2,-3)\\)"
       ]
      },
      {
       "id": "A9",
       "label": "9",
       "type": "choice",
       "stem": "Το σύστημα \\(\\begin{cases}x-2y=3\\\\-2x+4y=-6\\end{cases}\\)",
       "options": [
        "έχει μοναδική λύση.",
        "είναι αδύνατο.",
        "έχει άπειρες λύσεις.",
        "έχει μόνο τη λύση \\((3,0)\\)."
       ]
      },
      {
       "id": "A10",
       "label": "10",
       "type": "choice",
       "stem": "Η λύση του συστήματος \\(\\begin{cases}x+y+z=6\\\\y+z=5\\\\z=3\\end{cases}\\) είναι",
       "options": [
        "\\((1,2,3)\\)",
        "\\((3,2,1)\\)",
        "\\((1,3,2)\\)",
        "\\((2,1,3)\\)"
       ]
      },
      {
       "id": "A11",
       "label": "11",
       "type": "choice",
       "stem": "Στο σχήμα φαίνονται οι ευθείες \\(\\varepsilon_1:\\ x+y=3\\) και \\(\\varepsilon_2:\\ x-2y=0\\). Το σύστημα των εξισώσεών τους",
       "options": [
        "έχει μοναδική λύση, την \\((1,2)\\).",
        "έχει μοναδική λύση, την \\((2,1)\\).",
        "είναι αδύνατο.",
        "έχει άπειρες λύσεις."
       ],
       "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 248 224\" class=\"fig\" role=\"img\" aria-label=\"Οι ευθείες ε1: x+y=3 και ε2: x−2y=0\" font-family=\"'Comic Relief','Comic Neue','Comic Sans MS',cursive\" fill=\"#000\"><defs><marker id=\"aa11\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,1 L10,5 L0,9 z\" fill=\"#000\"/></marker></defs><line x1=\"22.0\" y1=\"151.2\" x2=\"234.0\" y2=\"151.2\" stroke=\"#000\" stroke-width=\"1.2\" marker-end=\"url(#aa11)\"/><line x1=\"73.0\" y1=\"202.2\" x2=\"73.0\" y2=\"14.0\" stroke=\"#000\" stroke-width=\"1.2\" marker-end=\"url(#aa11)\"/><text x=\"232.0\" y=\"168.2\" text-anchor=\"middle\" font-size=\"14\" font-style=\"italic\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\" stroke-linejoin=\"round\">x</text><text x=\"64.0\" y=\"20.0\" text-anchor=\"end\" font-size=\"14\" font-style=\"italic\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\" stroke-linejoin=\"round\">y</text><line x1=\"107.0\" y1=\"148.2\" x2=\"107.0\" y2=\"154.2\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"107.0\" y=\"167.2\" text-anchor=\"middle\" font-size=\"12\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\" stroke-linejoin=\"round\">1</text><line x1=\"141.0\" y1=\"148.2\" x2=\"141.0\" y2=\"154.2\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"141.0\" y=\"167.2\" text-anchor=\"middle\" font-size=\"12\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\" stroke-linejoin=\"round\">2</text><line x1=\"175.0\" y1=\"148.2\" x2=\"175.0\" y2=\"154.2\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"175.0\" y=\"167.2\" text-anchor=\"middle\" font-size=\"12\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\" stroke-linejoin=\"round\">3</text><line x1=\"209.0\" y1=\"148.2\" x2=\"209.0\" y2=\"154.2\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"209.0\" y=\"167.2\" text-anchor=\"middle\" font-size=\"12\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\" stroke-linejoin=\"round\">4</text><line x1=\"70.0\" y1=\"117.2\" x2=\"76.0\" y2=\"117.2\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"67.0\" y=\"121.2\" text-anchor=\"end\" font-size=\"12\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\" stroke-linejoin=\"round\">1</text><line x1=\"70.0\" y1=\"83.2\" x2=\"76.0\" y2=\"83.2\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"67.0\" y=\"87.2\" text-anchor=\"end\" font-size=\"12\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\" stroke-linejoin=\"round\">2</text><line x1=\"70.0\" y1=\"49.2\" x2=\"76.0\" y2=\"49.2\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"67.0\" y=\"53.2\" text-anchor=\"end\" font-size=\"12\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\" stroke-linejoin=\"round\">3</text><text x=\"68.0\" y=\"166.2\" text-anchor=\"end\" font-size=\"12\" font-style=\"italic\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text><line x1=\"52.6\" y1=\"28.8\" x2=\"222.6\" y2=\"198.8\" stroke=\"#000\" stroke-width=\"1.8\"/><text x=\"208.5\" y=\"181.8\" text-anchor=\"start\" font-size=\"14\" font-style=\"italic\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\" stroke-linejoin=\"round\">ε<tspan font-size=\"10\" dy=\"4\">1</tspan></text><line x1=\"25.4\" y1=\"175.0\" x2=\"222.6\" y2=\"76.4\" stroke=\"#000\" stroke-width=\"1.8\"/><text x=\"212.4\" y=\"71.5\" text-anchor=\"middle\" font-size=\"14\" font-style=\"italic\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\" stroke-linejoin=\"round\">ε<tspan font-size=\"10\" dy=\"4\">2</tspan></text></svg>"
      }
     ]
    }
   ]
  },
  {
   "title": "Θέμα Α — Σωστό / Λάθος",
   "intro": [],
   "groups": [
    {
     "title": "",
     "intro": [],
     "items": [
      {
       "id": "A12",
       "label": "12",
       "type": "tf",
       "stem": "Αν \\(D\\neq0\\), το σύστημα έχει μοναδική λύση, την \\((x,y)=\\left(\\dfrac{D_x}{D},\\dfrac{D_y}{D}\\right)\\)."
      },
      {
       "id": "A13",
       "label": "13",
       "type": "tf",
       "stem": "Αν \\(D=0\\), τότε το σύστημα είναι οπωσδήποτε αδύνατο."
      },
      {
       "id": "A14",
       "label": "14",
       "type": "tf",
       "stem": "Αν \\(D=D_x=D_y=0\\), τότε το σύστημα έχει πάντοτε άπειρες λύσεις."
      },
      {
       "id": "A15",
       "label": "15",
       "type": "tf",
       "stem": "Η ευθεία \\(y=3\\) είναι παράλληλη στον άξονα \\(x^{\\prime}x\\)."
      },
      {
       "id": "A16",
       "label": "16",
       "type": "tf",
       "stem": "Το ζεύγος \\((0,0)\\) είναι λύση κάθε συστήματος της μορφής \\(\\begin{cases}\\alpha x+\\beta y=0\\\\\\alpha^{\\prime}x+\\beta^{\\prime}y=0\\end{cases}\\)."
      },
      {
       "id": "A17",
       "label": "17",
       "type": "tf",
       "stem": "Η ορίζουσα \\(\\begin{vmatrix}\\alpha&\\beta\\\\\\gamma&\\delta\\end{vmatrix}\\) ισούται με \\(\\alpha\\beta-\\gamma\\delta\\)."
      },
      {
       "id": "A18",
       "label": "18",
       "type": "tf",
       "stem": "Αν δύο ευθείες έχουν διαφορετικές κλίσεις, το σύστημα των εξισώσεών τους έχει μοναδική λύση."
      },
      {
       "id": "A19",
       "label": "19",
       "type": "tf",
       "stem": "Η εξίσωση \\(0x+0y=4\\) είναι αδύνατη."
      }
     ]
    }
   ]
  },
  {
   "title": "Θέμα Β — Επιλογή και αιτιολόγηση",
   "intro": [],
   "groups": [
    {
     "title": "",
     "intro": [
      "Επιλέγεις τη σωστή απάντηση εδώ και γράφεις την αιτιολόγηση στο τετράδιό σου."
     ],
     "items": [
      {
       "id": "A20",
       "label": "20",
       "type": "choice",
       "stem": "Δίνεται το σύστημα \\(\\begin{cases}\\lambda x+y=1\\\\x+\\lambda y=1\\end{cases}\\), \\(\\lambda\\in\\mathbb{R}\\). Το σύστημα έχει μοναδική λύση αν και μόνο αν",
       "options": [
        "\\(\\lambda\\neq1\\)",
        "\\(\\lambda\\neq0\\)",
        "\\(\\lambda\\in\\mathbb{R}\\)",
        "\\(\\lambda\\neq1\\) και \\(\\lambda\\neq-1\\)"
       ]
      },
      {
       "id": "A21",
       "label": "21",
       "type": "choice",
       "stem": "Για \\(\\lambda=-1\\) το σύστημα της ερώτησης 20",
       "options": [
        "είναι αδύνατο.",
        "έχει άπειρες λύσεις.",
        "έχει μοναδική λύση, την \\((0,1)\\).",
        "έχει μοναδική λύση, την \\((1,0)\\)."
       ]
      },
      {
       "id": "A22",
       "label": "22",
       "type": "choice",
       "stem": "Για \\(\\lambda=1\\) το σύστημα της ερώτησης 20",
       "options": [
        "είναι αδύνατο.",
        "έχει μοναδική λύση, την \\(\\left(\\tfrac12,\\tfrac12\\right)\\).",
        "έχει άπειρες λύσεις, τις \\((\\kappa,1-\\kappa)\\), \\(\\kappa\\in\\mathbb{R}\\).",
        "έχει άπειρες λύσεις, τις \\((\\kappa,\\kappa-1)\\), \\(\\kappa\\in\\mathbb{R}\\)."
       ]
      },
      {
       "id": "A23",
       "label": "23",
       "type": "choice",
       "stem": "Για \\(\\lambda\\neq\\pm1\\) η λύση του συστήματος της ερώτησης 20 είναι",
       "options": [
        "\\(\\left(\\dfrac{1}{\\lambda-1},\\dfrac{1}{\\lambda-1}\\right)\\)",
        "\\(\\left(\\dfrac{1}{\\lambda+1},\\dfrac{1}{\\lambda+1}\\right)\\)",
        "\\((\\lambda+1,\\lambda+1)\\)",
        "\\(\\left(\\dfrac{1}{\\lambda+1},-\\dfrac{1}{\\lambda+1}\\right)\\)"
       ]
      },
      {
       "id": "A24",
       "label": "24",
       "type": "choice",
       "stem": "Οι ευθείες \\(\\varepsilon_1:\\ 2x+\\mu y=4\\) και \\(\\varepsilon_2:\\ x+3y=2\\) ταυτίζονται όταν",
       "options": [
        "\\(\\mu=3\\)",
        "\\(\\mu=2\\)",
        "\\(\\mu=-6\\)",
        "\\(\\mu=6\\)"
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "Θέμα Δ — Πρόβλημα",
   "intro": [],
   "groups": [
    {
     "title": "",
     "intro": [
      "Σε ένα κυλικείο \\(3\\) τοστ και \\(2\\) χυμοί κοστίζουν \\(10{,}5\\) €, ενώ \\(2\\) τοστ και \\(3\\) χυμοί κοστίζουν \\(9{,}5\\) €."
     ],
     "items": [
      {
       "id": "A25",
       "label": "25",
       "type": "choice",
       "stem": "Αν \\(x\\) € είναι η τιμή του τοστ και \\(y\\) € η τιμή του χυμού, ποιο σύστημα εκφράζει τα δεδομένα;",
       "options": [
        "\\(\\begin{cases}3x+2y=9{,}5\\\\2x+3y=10{,}5\\end{cases}\\)",
        "\\(\\begin{cases}3x+3y=10{,}5\\\\2x+2y=9{,}5\\end{cases}\\)",
        "\\(\\begin{cases}3x+2y=10{,}5\\\\2x+3y=9{,}5\\end{cases}\\)",
        "\\(\\begin{cases}x+y=10{,}5\\\\x-y=9{,}5\\end{cases}\\)"
       ]
      },
      {
       "id": "A26",
       "label": "26",
       "type": "choice",
       "stem": "Πόσο κοστίζει ένα τοστ;",
       "options": [
        "\\(2\\) €",
        "\\(2{,}5\\) €",
        "\\(3\\) €",
        "\\(1{,}5\\) €"
       ]
      },
      {
       "id": "A27",
       "label": "27",
       "type": "choice",
       "stem": "Πόσο κοστίζει ένας χυμός;",
       "options": [
        "\\(2{,}5\\) €",
        "\\(1\\) €",
        "\\(2\\) €",
        "\\(1{,}5\\) €"
       ]
      },
      {
       "id": "A28",
       "label": "28",
       "type": "choice",
       "stem": "Πόσο κοστίζουν μαζί \\(4\\) τοστ και \\(4\\) χυμοί;",
       "options": [
        "\\(16\\) €",
        "\\(20\\) €",
        "\\(14\\) €",
        "\\(18\\) €"
       ]
      }
     ]
    }
   ]
  }
 ]
};
