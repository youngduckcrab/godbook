---
title: 미분체와 초등함수로 적분하기
title_en: "Differential Fields and Integration in Elementary Terms"
summary: 미분을 곱의 법칙을 만족하는 연산으로만 보고, 미분이 있는 체의 대수를 세운다. 그 위에서 유리함수의 적분을 계산하고, 어떤 함수의 부정적분이 초등함수로 적히지 않는다는 것을 증명하며, 선형 미분방정식의 해를 붙인 체의 대칭을 군으로 나타낸다.
level: undergrad
order: 91
track: 대수
requires: [abstract-algebra, polynomials-fields-and-galois, ring-theory-2, groebner-bases, commutative-algebra-intro, plane-algebraic-curves, model-theory-intro, complex-linear-algebra, representation-theory-of-finite-groups, ordinary-differential-equations, linear-algebra-4, primality-and-factoring, field-theory-2, complex-numbers, differential-geometry-of-surfaces, analysis-intro, riemann-integral, language-of-math, topology-intro, series-and-power-series, complex-analysis, complex-analysis-2, complex-analysis-3, modules-over-euclidean-domains, number-theory-intro, modules-2, matrix-groups-and-lie-algebras, group-actions-and-sylow, stirling-and-de-moivre-laplace, prime-number-theorem, elliptic-curves-intro, vector-calculus]
status: in-progress
planned_units: []
---

$e^{-x^2}$의 부정적분은 분명히 있습니다. 연속함수이므로 끝점을 움직이는 정적분으로 쓰면 됩니다. 그런데 그것을 다항식, 지수함수, 로그, 거듭제곱근으로 된 식 하나로 적을 수는 없다고 합니다. "아직 못 찾았다"가 아니라 "없다"는 것을 어떻게 증명할까요? 가능한 식은 무한히 많으므로 하나씩 해 볼 수는 없습니다.

이 강의의 방법은 근의 공식이 없다는 것을 증명할 때와 같습니다. 식 하나하나를 보지 않고 식으로 만들 수 있는 것 전체의 구조를 봅니다. 다항식의 근에서는 그 구조가 체와 자기동형이었고, 적분에서는 미분이 있는 체, 곧 미분체입니다. 미분체를 다루는 동안에는 극한을 쓰지 않습니다. 미분에서 필요한 것은 합과 곱을 미분하는 규칙뿐이고, 로그와 지수도 그 미분이 만족하는 등식으로만 봅니다. 해석학이 필요한 곳은 진짜 함수를 미분체의 원소로 바꾸는 자리입니다. 거기서는 복소해석의 정리로 유리형 함수 전체가 미분체라는 것, 실변수의 초등함수가 작은 원판의 정칙함수로 이어진다는 것, 그리고 계수가 정칙인 선형 방정식이 원판에서 풀린다는 것을 보입니다. 거꾸로 미분체 안에서 얻은 초등적분의 식을 진짜 원시함수로 바꿀 때에는 작은 원판에서 정칙 로그를 잡습니다.

이 강의에서 환의 미분이라 하면 합을 보존하고 곱의 법칙을 만족하는 함수입니다. 원소 $a$의 미분은 $a'$으로, 미분하면 $0$이 되는 원소 전체는 $\operatorname{Const}(K)$로 씁니다. $\dfrac{a'}{a}$은 로그 미분이라 부릅니다. 다항식 $f$에 붙인 $f'$은 형식적 도함수이고, 계수만 미분한 다항식은 $f^{\delta}$로 따로 씁니다. 체의 표수는 대부분 $0$으로 두고, 필요한 곳마다 진술에 적습니다.

내용은 Michael F. Singer 의 *Introduction to the Galois Theory of Linear Differential Equations*(출처 항목 `singer-differential-galois`), Askold Khovanskii 의 *Comments on J. F. Ritt's book Integration in Finite Terms*(출처 항목 `khovanskii-comments-on-ritt`), Tobias Dyckerhoff 의 *The Inverse Problem of Differential Galois Theory over the Field R(z)*(출처 항목 `dyckerhoff-inverse-differential-galois`), Partha Kumbhakar 와 Varadharaj R. Srinivasan 의 *Liouville's Theorem on integration in finite terms for $\mathrm{D}_\infty$, $\mathrm{SL}_2$ and Weierstrass field extensions*(출처 항목 `kumbhakar-srinivasan-liouville-theorem`), Rémi Jaoui 와 Jonathan Kirby 의 *Integration in finite terms and exponentially algebraic functions*(출처 항목 `jaoui-kirby-integration-in-finite-terms`), 그리고 Lean 수학 라이브러리의 미분체 파일들(출처 항목 `mathlib4-differential-fields`)을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 대수적 폐포가 필요해 보이는 자리에서는 유한한 분해체를 씁니다. 다루지 않는 것도 있습니다. 리–콜친 정리와 미분 갈루아 군의 항등원 성분이 가해인 것으로 리우빌 해를 가려내는 정리, 코바시치 알고리즘과 리시 알고리즘의 일반 단계, 거듭제곱의 곱을 적분하는 체비쇼프의 정리와 펠 방정식에서 나오는 아벨 적분, 변수가 여럿인 미분체, 미분 갈루아 이론의 역문제와 실수체 위의 피카르–베시오 이론은 다루지 않습니다. 표수가 소수인 체의 미분은 표수의 가정이 왜 필요한지 보이는 예로만 다룹니다.
