---
title: "체론 2: 작도와 원분다항식"
title_en: "Field Theory II: Constructions and Cyclotomic Polynomials"
summary: 복소평면에서 자와 컴퍼스로 작도할 수 있는 점을 정의하고, 그것이 정확히 유리수에서 제곱근을 유한 번 붙여 얻는 이차 탑 안의 수라는 것을 증명한 뒤 각의 삼등분과 배적의 불가능성을 보인다. 원분다항식과 그 기약성, 원분체의 갈루아 군, 정다각형의 가우스–방첼 정리, 원시원 정리를 다룬다.
level: undergrad
order: 16
track: 대수
requires: [language-of-math, number-theory-intro, linear-algebra, analysis-intro, abstract-algebra, group-actions-and-sylow, polynomials-fields-and-galois, complex-numbers, number-theory-2, group-theory-2, ring-theory-2, combinatorics-and-graphs, analytic-number-theory-intro]
status: in-progress
planned_units:
  - 작도할 수 있는 점
  - 작도할 수 있는 수의 체
  - 세 가지 작도 문제
  - 원분체와 갈루아 군
  - 가우스–방첼
  - 원시원 정리
---

자와 컴퍼스만으로 주어진 각을 삼등분할 수 있는가, 부피가 두 배인 정육면체의 모서리를 그릴 수 있는가, 정칠각형을 그릴 수 있는가는 오래된 물음입니다. 이 강의는 이 물음들을 체의 차수에 관한 물음으로 바꾸어 답합니다. 자와 컴퍼스로 새 점을 얻는 일은 대수적으로 이차방정식 하나를 푸는 일이므로, 작도할 수 있는 수는 유리수에서 출발해 제곱근을 하나씩 유한 번 붙여 얻는 수이고 그 차수는 $2$의 거듭제곱이어야 합니다.

강의는 다항식환과 체 강의의 근호 확대와 갈루아 이론 위에 서 있습니다. 1단원에서 차수가 $2$인 확대와, 근호 탑 가운데 지수가 모두 $2$인 이차 탑을 다룹니다. 평면은 복소평면 $\mathbb{C}$로 두고, 실수는 복소수 강의의 약속대로 $\iota$로 옮겨 씁니다. $\mathbb{R} \subseteq \mathbb{C}$라고 쓰지 않습니다.

내용은 Thomas W. Judson 의 *Abstract Algebra: Theory and Applications*(출처 항목 `judson-abstract-algebra`)의 21장과 Tom Leinster 의 *Galois Theory*(출처 항목 `leinster-galois-theory`)의 5.3절을 바탕으로 합니다. 출처와 진술이나 증명이 다른 곳, 출처의 빈틈과 오류는 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 대수적 폐포도 쓰지 않습니다.
