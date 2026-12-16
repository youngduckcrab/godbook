---
title: 진릿값과 논리적 귀결
summary: 명제 변수에 참과 거짓을 정하는 진릿값 할당으로 논리식의 진릿값을 재귀로 정의하고, 진릿값이 나오는 명제 변수의 값으로만 정해진다는 것을 증명한다. 항진식, 만족가능, 논리적 귀결, 논리식의 논리적 동치를 정의하고, 진리표로 하는 판정, 귀결과 만족 불가능의 관계, 의미론적 연역 정리, 균등 대입을 증명한다.
concepts:
  - truth-assignment
  - truth-value-depends-only-on-occurring-variables
  - tautology-and-satisfiable-formula
  - tautology-is-decided-by-finitely-many-assignments
  - semantic-entailment
  - entailment-unsatisfiability-and-deduction
  - equivalent-formulas
  - uniform-substitution
---

1단원의 논리식은 기호열일 뿐이어서 참도 거짓도 아니었습니다. 이 단원은 논리식에 뜻을 줍니다. 명제 변수마다 참과 거짓 가운데 하나를 정하면 연결사의 진리표를 따라 논리식 전체의 진릿값이 정해지고, 그 위에서 "항상 참", "참일 수 있음", "따라 나옴"을 정의합니다. 1단원의 [[recursion-on-propositional-formulas|명제 논리식 위의 재귀]]와 [[subformula-and-occurring-variables|나오는 명제 변수]]를 그대로 씁니다.

[[truth-assignment|진릿값 할당과 논리식의 진릿값]]은 명제 변수에서 $\{T, F\}$로 가는 함수 $v$를 할당이라 하고, 논리식 위의 재귀로 진릿값 $\overline{v}(A)$를 정의합니다. 연결사의 표는 수학의 언어의 [[logical-connectives|논리 연결사]]와 [[conditional-statement|조건문]]의 진리표와 같습니다. $\overline{v}(A) = T$일 때 $v \models A$로 쓰고, 이 "만족"의 조건을 연결사마다 정리합니다. 줄임말인 $\top$과 $\leftrightarrow$의 값은 정의에 넣지 않고 증명으로 얻습니다.

할당은 무한히 많은 명제 변수에 값을 주지만, [[truth-value-depends-only-on-occurring-variables|진릿값은 나오는 명제 변수의 값으로 정해진다]]는 정리에 의해 논리식 하나의 진릿값은 그 논리식에 적힌 유한 개의 명제 변수의 값만으로 정해집니다.

[[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]은 모든 할당이 만족하는 논리식(항진식), 어떤 할당이 만족하는 논리식(만족가능), 어느 할당도 만족하지 않는 논리식(만족 불가능)을 정의하고, 논리식의 집합에도 만족가능을 정의합니다. 집합이 만족가능하려면 한 할당이 모든 원소를 함께 만족해야 하므로, 원소마다 만족가능해도 집합은 만족 불가능할 수 있습니다.

앞의 정리 덕분에 할당 전체를 살필 필요가 없습니다. [[tautology-is-decided-by-finitely-many-assignments|진리표로 하는 판정]]은 나오는 명제 변수에 값을 주는 $2^n$가지 방법, 곧 진리표의 줄만 보면 항진식인지, 만족가능한지, 유한 개의 논리식이 함께 만족가능한지 알 수 있다는 것입니다. 수학의 언어에서 명제의 진리표를 그리던 계산이, 여기서는 정의된 대상인 "진리표"와 그 줄로 정확해집니다.

[[semantic-entailment|논리적 귀결]] $\Gamma \models A$는 $\Gamma$를 만족하는 할당이 모두 $A$도 만족한다는 것입니다. 항진식과의 관계, 단조성과 추이성, 연결사마다의 규칙, 만족 불가능한 집합은 모든 것을 귀결한다는 것을 진술하고, 유한 집합의 귀결도 진리표로 판정됨을 보입니다. 이 사실들은 증명 체계의 규칙과 하나씩 맞서는 것으로, 자연연역의 건전성을 증명할 때 씁니다.

[[entailment-unsatisfiability-and-deduction|귀결과 만족 불가능, 의미론적 연역 정리]]는 "$\Gamma \models A$인 것은 $\Gamma \cup \{\neg A\}$가 만족 불가능할 때"라는 귀류법의 의미론적인 꼴과, "$\Gamma \models (A \to B)$인 것은 $\Gamma \cup \{A\} \models B$일 때"라는 의미론적 연역 정리입니다. 완전성 정리는 앞의 것을 써서 "귀결이면 이끌어 낼 수 있다"를 "만족 불가능하면 모순이다"로 바꿉니다.

[[equivalent-formulas|논리식의 논리적 동치]]는 모든 할당에서 진릿값이 같은 두 논리식의 관계입니다. 수학의 언어의 [[logical-equivalence|논리적 동치]]는 명제에 대한 같은 생각이었고, 이 강의는 논리식에 그 기호 $\equiv$를 쓰지 않고 "논리적으로 동치"라는 낱말만 씁니다. $(A \leftrightarrow B)$가 항진식인 것, 서로를 귀결하는 것, 진리표의 모든 줄에서 같은 것이 모두 같은 말이고, 이 관계는 논리식 전체 위의 동치관계입니다.

마지막으로 [[uniform-substitution|균등 대입과 항진식]]은 논리식의 명제 변수를 다른 논리식으로 한꺼번에 바꾸는 대입을 재귀로 정의합니다. 대입한 논리식의 진릿값은 원래 논리식의 다른 할당에서의 진릿값과 같다는 대입 보조정리로, 항진식에 대입하면 항진식이고, 논리적으로 동치인 것을 바꿔 넣어도 논리적으로 동치라는 것을 얻습니다.
