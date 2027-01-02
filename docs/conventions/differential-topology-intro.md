# 미분위상 입문 (`differential-topology-intro`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`.

## 강의 전체에서 지킨 것

- 8단원 58개 항목. 분야는 low-dimensional-topology 52개, real-analysis 6개(`smooth-map-on-a-subset`, `smooth-bump-functions`, `smooth-approximation-on-compact-sets`, `slices-of-content-zero`, `sard-theorem-in-rn`, `smooth-division-lemma`). **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.**
- **다양체는 모두 ℝᴺ 의 부분집합이다**(N ≥ 1). 추상적인 다양체는 이 강의에 없고 강의 '매끄러운 다양체' `abstract-smooth-manifold` 에 있다(둘의 일치는 `embedded-and-abstract-manifolds-agree`). **공집합은 모든 m 에서 m차원 다양체**이고, 차원 0 도 다양체이다. "다양체"라고만 하면 경계가 없다. "경계가 있는 다양체"는 경계가 공집합인 것을 허락한다. 0차원 다양체의 경계는 늘 공집합이다.
- **"매끄럽다"는 모든 k 에서 k번 연속미분가능하다는 뜻**이다. 부분집합 위에서는 점마다 둘레의 열린집합까지 매끄럽게 늘릴 수 있다는 뜻이다(`smooth-map-on-a-subset`). ℝ 의 부분집합 위의 함수는 {te₁} ⊆ ℝ¹ 위의 것으로 읽는다.
- **경계는 bdry M, 위상 경계는 ∂A** 이다. 둘이 같은 것은 차원이 N 이고 M 이 닫힌집합일 때이다(`manifold-with-boundary` (10)).
- **국소 매개화는 m ≥ 1 에서만** 말한다(정의역이 ℝᵐ 의 열린집합). m = 0 은 항목마다 따로 정했다: 방향은 점마다 1 이나 −1, 지표는 1, 모든 점이 모스 지수 0 인 비퇴화 임계점. 이 사이트의 자연수는 1 부터이므로 "m 은 0 이상인 정수"라고 적는다.
- **시각을 앞에 놓는다**: 매끄러운 호모토피의 정의역은 Z_M = {te₁ ⌢ x} 이다. 연속함수의 호모토피(`homotopy-of-maps`)는 X × [0, 1], 곧 시각이 뒤이다. 바꾸는 말은 `smooth-homotopy` (1).
- **방향의 순서 약속**: 핵을 앞에(`orientation-of-a-vector-space` (6)), 바깥쪽 벡터를 앞에(`boundary-orientation`), 법벡터를 앞에(o^ν, `oriented-manifold` (6)), 시각을 앞에(`boundary-orientation` (4)). 책마다 다르므로 부호가 붙은 식을 옮길 때 다시 계산한다.
- **콤팩트와 연결의 가정**: 두 차수는 M 이 콤팩트, P 가 공집합이 아니고 연결일 때만 정한다(M 은 공집합이어도, 연결이 아니어도 된다). 다만 경계에서 세는 보조정리(`mod-2-degree` (1)(2), `brouwer-degree` (1)(2))는 **F⁻¹(y) 가 콤팩트**이기만 하면 된다. 관 근방은 M 이 콤팩트이고 공집합이 아닐 때만 있다.
- **증명하지 않은 것을 말하지 않는다**: 지표합 I(M) 이 오일러 지표와 같다는 일반 정리, 브라우어 차수와 사상도·감는 수를 잇는 진술, 법 2 감음수와 감는 수를 잇는 진술. 예에서 두 수를 견주는 것만 있다. 뒤의 강의에 생긴 것: I(M) 은 드람 코호몰로지로 정한 오일러 표수와 같고(매끄러운 다양체 `morse-inequalities-and-euler-characteristic` (4)), 구면의 매끄러운 사상에서 브라우어 차수는 사상도와 같으며(대수적 위상수학 `local-degree-computations` (5)), 원에서 사상도는 감는 수와 같다(`singular-homology-of-sphere-maps` (4)). 법 2 감음수와 감는 수를 잇는 진술은 여전히 없다.
- 브라우어 고정점 정리, 짝수 차원 구면의 접벡터장, 대수학의 기본정리는 앞 강의에 다른 증명이 있다(`no-smooth-retraction-onto-the-boundary`, `brouwer-degree-applications` 가 그렇게 밝힌다).
- 싣지 않은 것: 추상적인 다양체, 벡터 다발, 횡단성의 일반론, 보르디즘.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 좌표 부분공간과 그 반쪽 | $E_m^N$, $H_m^N$ | `smooth-manifold-in-rn`, `manifold-with-boundary`. E 는 앞의 m개 좌표만 남은 것, H 는 그 가운데 **y₁ ≥ 0** 인 것(1 ≤ m). 경계는 첫째 좌표에서 읽는다 |
| 곱 | $M \frown L$ | `smooth-manifold-in-rn` (3). {x ⌢ y} ⊆ ℝ^{N+N′}. 순서쌍의 M × L 이 아니다. **경계가 있는 두 다양체의 곱은 정하지 않는다**(구간과의 곱 Z 만 `manifold-with-boundary` (9)(iv)) |
| 접공간, 차원 | $T_pM$, $\dim M$ | `tangent-space-of-a-manifold`. ℝᴺ 의 부분공간이고 점 p 로 옮기지 않는다. 경계점에서도 m차원 전체이다(`manifold-with-boundary` (4)). 대수기하의 T_pX, 매개 곡면의 T_p𝐱 와 다르다 |
| 미분 | $d_pf$ | `derivative-of-a-map-between-manifolds`, 경계가 있으면 `manifold-with-boundary` (5). 열린집합에서는 Df(p) 와 값이 같다. 실숫값이면 T_pM → ℝ |
| 다양체의 경계 | $\operatorname{bdry} M$ | `manifold-with-boundary` |
| 단면 | $A_t$, $h_t$ | A_t 는 집합의 단면(`slices-of-content-zero`), h_t 는 매끄러운 호모토피의 시각 t 에서의 단면(`smooth-homotopy`) |
| 임계점의 집합 | $C_f$, $D_f$ | `sard-theorem-in-rn`, `sard-theorem-for-manifolds`. B = bdry M 일 때 **D_f = C_f ∪ C_{f\|_B}**, m = 0 이면 C_{f\|_B} = ∅. 불연속점의 집합 D_f(`riemann-lebesgue-criterion`)와 다르다 |
| 역상과 개수 | $f^{-1}(y)$, $\#A$ | `regular-value-of-a-smooth-map`, `counting-preimages-of-regular-values`. #A 는 유한집합의 원소의 개수. 소수 계승 N#, 사슬 사상 f_#, 튜링 기계의 글자 #, 매듭의 연결합과 다르다 |
| 경계점의 짝 | $p^*$ | `boundary-points-of-a-one-manifold` (3). 같은 연결 성분의 다른 경계점. 콤팩트 1차원에서만. 반사점 x\*(`green-function-of-the-half-plane`), 켤레전치와 다르다 |
| 시각을 앞에 둔 곱 | $Z_M$ | `smooth-homotopy`. M 은 경계가 없다 |
| 법 2 차수 | $\deg_2 f$ | `mod-2-degree`. **정수 0 또는 1** 이고 ℤ₂ 의 원소가 아니다. 합은 합동식으로 적는다((8)) |
| 법 2 감음수 | $W_2(f, z)$ | `mod-2-winding-number`. **k ≥ 2**, f : X → ℝᵏ, dim X = k − 1. k = 1 은 (4)의 셈으로 대신한다. 감는 수 W(γ, a), 바이어슈트라스 함수 W, 매듭 이론의 연결합 W₂(`link-group-examples`)와 다르다 |
| 방향 | $o$, $-o$, $o_p$, $o \frown o'$, $o^\nu$ | `orientation-of-a-vector-space`, `oriented-manifold`. o^ν 는 (ν, w₁, …) 이 표준 방향의 양의 기저인 것 |
| 부호 | $\operatorname{sgn} T$, $\operatorname{sgn} d_xf$, $\operatorname{sgn} c$ | 방향이 있는 두 공간의 동형사상의 부호, 0 이 아닌 실수의 부호(`degree-over-a-point-of-a-compact-set`). **0 에는 정하지 않는다.** 치환의 부호, 순서체의 sgn 과 다르다 |
| 구면의 표준 방향 | | `boundary-orientation` (5). **det[x w₁ … w_n] > 0**. 닫힌 공의 경계의 방향이다. ‖x‖² 의 정칙값의 역상으로 보고 핵의 방향을 주면 이것의 **(−1)ⁿ 배**이다 |
| 초곡면의 두 쪽 | $D$, $E$, $\nu$, $h_x$ | `jordan-brouwer-separation-theorem`. **안쪽 영역** D(유계), **바깥쪽 영역** E, 바깥쪽 단위 법벡터 ν, h_x(y) = ρ(y − x). M 은 콤팩트·연결이고 n ≥ 2 |
| 브라우어 차수 | $\deg f$ | `brouwer-degree`. 연속이기만 한 함수는 **과녁이 𝕊ᵐ, m ≥ 1 일 때만** `brouwer-degree-properties` (6). M = ∅ 이면 0. m = 0 이면 P 는 한 점이다 |
| 점 위의 차수 | $\deg(f, D, y)$ | `degree-over-a-point-of-a-compact-set`. D 는 **아무 콤팩트 집합**, f 는 매끄럽고 ∂D 에서 f ≠ y. 이 D 는 안쪽 영역이 아니다 |
| 고립 영점의 지표 | $\operatorname{ind}_z(v)$, $\operatorname{ind}_p(v)$ | `index-of-an-isolated-zero`(ℝⁿ 의 열린집합), `tangent-vector-field-on-a-manifold`(다양체. m = 0 이면 1). 방향을 쓰지 않는다 |
| 옮긴 벡터장 | $v_\psi$, $h_*v$ | `tangent-vector-field-on-a-manifold`. v_ψ 는 매개화의 정의역에서, h_\*v 는 미분동형의 과녁에서. 유도 준동형 h_\* 와 다르다 |
| 상수 벡터의 사영 | $v_a$ | 같은 항목 (7). v_a(p) = proj_{T_pM} a. 전압 v_a 와 다르다 |
| 지표합 | $I(M)$ | `poincare-hopf-theorem`. 콤팩트 다양체의 정수. I(∅) = 0. **"오일러 지표", "오일러 수"라 부르지 않는다.** 아이디얼 I, 증강 아이디얼 I_G 와 다르다 |
| 법벡터의 집합, 합 사상 | $E(M)$, $\theta$, $E_\delta(M)$ | `tubular-neighbourhood-theorem`. E(M) ⊆ ℝ^{2N}, θ(p ⌢ w) = p + w. 보통의 법다발이지만 다발이라는 말을 쓰지 않는다. **영벡터도 법벡터이다** |
| 관 근방, 가장 가까운 점, 닫힌 관 | $U_\delta(M)$, $r$, $N_\varepsilon(M)$ | 같은 항목. U_δ 는 거리 < δ, N_ε 은 거리 ≤ ε(0 < ε < δ). δ 는 **관 반지름**. 관 반지름은 하나로 정해지지 않는다 |
| 접그래디언트 | $\operatorname{grad}_M f$ | `morse-functions-exist`. 접벡터장이다. y 에 대한 그래디언트 grad_y(`green-function-of-a-disc`)와 아래첨자의 뜻이 다르다 |
| 일차함수를 더한 것 | $f_a$, $\pi_f$ | 같은 항목. f_a = f + ⟨a, ·⟩, π_f : E(M) → ℝᴺ, π_f(p ⌢ w) = w − grad_M f(p). 확대의 사영 π_f(`extension-from-a-factor-set`)와 글자만 같다 |
| 지수별 임계점의 개수 | $c_\lambda$ | `morse-functions-and-index-sum`. λ 는 모스 지수(0 이상 m 이하인 정수) |

**항목 안에서만 쓰는 이름**: λ(t)·β·σ·χ_i(`smooth-bump-functions`), T(원환면. `preimage-examples` (3)의 것. 3·4·6·7·8단원의 예도 이 글자로 인용한다)와 T(벡터공간의 선형사상), R(`counting-preimages-of-regular-values` 의 정칙값의 집합), F_c·G_c(`one-manifold-examples`), δ(a, b)(`orientation-of-a-vector-space`), f_k·r(`brouwer-degree-properties` (7). r 는 반사이고 관 근방의 r 가 아니다), π(`tangent-fields-with-nondegenerate-zeros` 의 E(M) → ℝᴺ 와 `sard-theorem-examples` 의 구면의 사영), G·H(`tangent-fields-with-nondegenerate-zeros`, `morse-functions-and-index-sum` 의 두 행렬), Q_λ(`morse-lemma`), p_{ε,δ}(`morse-function-examples`).

## 용어

- **1단원**: **매끄러운 연장**, **매끄러운 미분동형**(열린집합에서는 `diffeomorphism-of-open-sets` 의 것이 모든 k 에서 성립하는 것과 같다), **범프 함수**, **이음 함수**, **매끄러운 단위분할**(콤팩트 집합과 유한 덮개의 것만 있다), **펴는 미분동형**, **국소 매개화**, **접벡터**.
- **이음 함수의 둘**: `smooth-bump-functions` (3)의 σ 는 매끄럽고 a 에서 b 까지이다. 중심극한정리의 `smooth-transition-polynomial` 은 다항식으로 만든 p 이고 세 번 미분가능하기만 하다.
- **정칙점·임계점·정칙값·임계값**(`regular-value-of-a-smooth-map`, 경계가 있으면 `preimage-in-a-manifold-with-boundary`)은 **전사인지**로 정한 사상의 말이다. **값이 아닌 점은 모두 정칙값이다.** 경계가 있으면 거의 언제나 f 와 f|_B 둘 다의 정칙값이어야 한다. 정칙 곡선·정칙 매개 곡면은 미분이 단사라는 뜻이고, 벡터장의 임계점(`equilibrium-and-stability`)은 영벡터인 점, 검정의 임계값(`upper-normal-quantile`)은 기각을 가르는 수이다.
- **잠김·매장**(`immersions-and-embeddings`): 매장은 상으로의 위상동형사상인 잠김이다. 수체의 매장(`embeddings-of-a-number-field`), 요네다 매장, 모형론의 매장, 대수기하의 닫힌 매장과 다르다.
- **반쪽으로 펴는 미분동형·늘린 매개화·출발 속도·안쪽 벡터·바깥쪽 벡터**(`manifold-with-boundary`): 안쪽·바깥쪽은 **경계점의 접벡터**에만 쓰고 경계에 접하는 벡터는 어느 쪽도 아니다. 늘린 매개화는 M 의 밖까지 정의된다. 조르당 곡선의 안쪽 ins(𝒥), 원의 안쪽, 초곡면의 안쪽 **영역**은 점의 집합의 말이다.
- **단위 속력 국소 매개화**·**(q, v)의 단위 속력 최대 곡선**(`unit-speed-curves-in-a-one-manifold`): 정의역은 구간이고 경계점이 있으면 닫힌 끝을 갖는다. 그래서 국소 매개화의 정의(열린집합)와 다르다. "원"과 "호"는 `one-manifold-examples` 에서만 미분동형인 집합의 뜻이다.
- **동질성**(`homogeneity-of-manifolds`)은 연결 다양체의 점을 옮기는 미분동형이 있다는 정리의 이름이다. 램지 이론의 "동질"(색칠)과 다르다.
- **홀함수**(`odd-maps-have-odd-winding-number`)는 𝕊ᵏ 위에서 f(−x) = −f(x) 이다. 원 𝕋 위의 것(`odd-maps-of-circle`)과 같은 조건이다. **보르수크–울람 정리**는 일반 차원의 `borsuk-ulam-theorem` 을 가리키고, `odd-maps-of-circle` (3)은 "1차원 보르수크–울람 정리"라고 적는다(별칭은 두 항목에 다 있다).
- **차수는 늘 앞말을 붙인다**: 브라우어 차수, 법 2 차수, 점 위의 차수. **사상도**(`degree-of-a-sphere-map`, 호몰로지로 정한 것)와 정의가 다르고 이 강의에서는 두 수를 견주지 않는다(구면의 매끄러운 사상에서 같다는 것은 대수적 위상수학 `local-degree-computations` (5)). 별칭 "Brouwer degree"는 두 항목에 다 있으므로 링크할 때 id 를 확인한다. 다항식의 차수, 꼭짓점의 차수와도 다르다.
- **같은 방향·양의 기저·핵의 방향·직합의 방향**(`orientation-of-a-vector-space`), **연속 틀·역상의 방향·연속 단위 법벡터장**(`oriented-manifold`), **경계의 방향**. **방향을 지킨다·뒤집는다**는 동형사상·국소 매개화·미분동형에 쓴다. 곡선의 다시 매기기(`regular-reparametrization`), 입방체의 매개변수 바꾸기(`reparametrization-of-a-cube`)의 같은 말은 매개변수의 것이다. **미분동형이 아닌 사상에는 쓰지 않는다.**
- **표준 방향**은 셋이다: ℝᵐ, m = N 인 다양체, 𝕊ⁿ. ℝ² 의 단위원의 표준 방향은 e₁ 에서 e₂ 쪽이다(반시계).
- **가까운 정칙값**(`degree-over-a-point-of-a-compact-set`)은 y 의 둘레의 것이 아니라 **모든 x ∈ ∂D 에서** ‖y′ − y‖ < ‖f(x) − y‖ 인 정칙값이다. ∂D = ∅ 이면(D = ∅) 거리의 조건이 없다.
- **고립 영점·떼어 놓는 반지름·비퇴화 영점**(`index-of-an-isolated-zero`): 복소해석의 "고립된 영점"(`zeros-of-holomorphic-functions`)은 정칙함수의 것이다. **지표**라고만 쓰면 여기의 영점의 지표이고, 표현·유한 아벨군의 지표(character), 부분군의 지표, 오일러 지표와 다르다.
- **지표합**은 다양체의 수 I(M) 이다. 케일리 그래프의 고윳값을 적는 지표합(`spectra-of-abelian-cayley-graphs`)과 다르다.
- **가우스 사상**(`gauss-map-degree-and-index-sum`)은 콤팩트 초곡면 M 위의 ν : M → 𝕊^{n−1} 이다. 곡면의 미분기하의 것(`gauss-map-and-integral-of-curvature`)은 매개변수의 집합에서 정의된다.
- **비퇴화**는 여기서 임계점(`nondegenerate-critical-point`)과 영점에 쓴다. f 의 비퇴화 임계점과 grad_M f 의 비퇴화 영점은 같다(`morse-functions-and-index-sum` (1)(ii)). 이차형식·킬링 형식·상자·삼각형·자기일치 함수의 비퇴화와 다르다.
- **모스 지수**는 음의 관성지수 n₋(H) 이고 벡터장의 지표와 다르다. 이음은 ind_p(grad_M f) = (−1)^λ. 변분법의 모스 지표(이 사이트에 없다)와 다르다. **모스 함수**는 임계점이 없어도 되고 임계값이 서로 다를 필요도 없다.
- 고전역학의 수학(`classical-mechanics-intro.md`)과 겹치는 것: **정칙점**은 같은 뜻이다(`completely-integrable-system`). 다양체에 머무는 운동은 `constrained-motion` 이다. 원환면 𝕋ⁿ(`compact-level-sets-are-tori`)은 ℝ²ⁿ 의 부분집합이다. 2-형식의 **비퇴화**(`darboux-theorem`)는 임계점의 비퇴화와 다르다.
- 리만 기하 입문(`riemannian-geometry-intro.md`)과 겹치는 것: 접벡터의 집합 TM(`tangent-bundle-of-a-manifold`)과 접벡터장의 적분곡선·흐름(`flow-on-a-manifold`)이 그 강의에 있다. 그 강의의 **법벡터**는 ℝᴺ 이 아니라 큰 다양체의 접공간 안에서 잡는다(`second-fundamental-form-of-a-submanifold`). **지표 형식** ℐ_γ(`second-variation-of-energy`)는 벡터장의 지표, 모스 지수와 다르다.
- 위상미분 입문(`topological-derivative-intro.md`)과 겹치는 것: **위상미분**(`topological-derivative`)은 작은 구멍을 낼 때의 변화를 크기 함수로 나눈 극한이고 미분위상과 이름만 비슷하다.
- 함수해석(`functional-analysis.md`)과 겹치는 것: 프레드홀름 지표 ind(T)(`fredholm-operator`)는 벡터장의 영점의 지표 ind_z(v) 와 다르다.
- 매끄러운 다양체(`smooth-manifolds.md`)와 겹치는 것: 차트로 정한 다양체와 접벡터(미분법)는 `embedded-and-abstract-manifolds-agree` 로 이 강의의 것과 같은 것이 된다. 그 강의의 **차수**(`top-cohomology-and-degree`)는 고유 사상의 것이고 콤팩트하면 이 강의의 브라우어 차수이다((4)(iii)). 경계 쪽 반공간은 그 강의에서 ℍ^m = {u₁ ≥ 0} 이다. 사드 정리의 번호 붙은 진술은 이 강의의 것(ℝᴺ 안의 다양체)뿐이다.
- 대수적 위상수학(`algebraic-topology.md`)과 겹치는 것: **사상도**·**국소 차수** deg(f, a)(`local-degree`)와 닫힌 방향 다양체의 **차수**는 호몰로지로 정한다. 위상적으로만 구면인 부분집합의 분리 정리는 `topological-jordan-brouwer-theorem` 이다.

## 증명되어 번호로 인용하는 것

1단원(유클리드 공간 안의 매끄러운 다양체): `smooth-map-on-a-subset`의 (1)–(8) ((1)(iii) 역함수 정리 (3) 성분 (4) 연산 (5) 합성 (6) 제한 (7) 국소성 (8) 한 변수), `smooth-bump-functions`의 (1)–(5) ((2) 범프 함수 (3) 이음 함수 (4) 유한 단위분할 (5) 콤팩트 집합에서의 연장), `smooth-approximation-on-compact-sets`의 (1)–(2) ((2) 홀사상), `smooth-manifold-in-rn`의 (1)–(5) ((1) 차원 N 과 0 (2) 국소성 (3) 곱 (4) 미분동형으로 옮기기 (5) 국소 경로연결), `local-parametrization-of-a-manifold`의 (1)–(6) ((1) 매개화·방정식·그래프 (3) 역도 매끄럽다 (4) 좌표 바꾸기 (5) 매끄러움의 판정 (6) 공을 정의역으로), `tangent-space-of-a-manifold`의 (1)–(7) ((2) 매개화로 (3) 방정식으로 (4) 차원은 하나 (6) 곱 (7) 접평면과 같다), `derivative-of-a-map-between-manifolds`의 (1)–(8) ((3) 연쇄법칙 (5) 역함수 정리 (6) 미분이 0 이면 (7) 매개화로 계산 (8) 실숫값 함수와 극값), `smooth-manifold-examples`의 (1)–(6) ((1) 구면 (2) 그래프 (5) 아닌 것 (6) 차원 N 인 콤팩트 다양체는 공집합).

2단원(정칙값과 경계가 있는 다양체): `regular-value-of-a-smooth-map`의 (1)–(7) ((2) m < n (4) 콤팩트일 때 (5) 정칙점 근방의 꼴 (6) 열린 사상), `immersions-and-embeddings`의 (1)–(4) ((2) 매장의 상 (3) 콤팩트이면 단사인 잠김은 매장), `preimage-of-a-regular-value`의 (1)–(4) ((1) 차원과 접공간 (4) 정칙점만 모으면), `manifold-with-boundary`의 (1)–(10) ((1) 경계점은 잘 정해진다 (2) 경계는 m − 1차원 다양체 (3) 늘린 매개화 (4) 접공간 (5) 미분 (6) 안쪽과 바깥쪽 (7) 미분동형 (8) **g ≥ 0 인 쪽** (9) 예 (10) bdry M = ∂M), `preimage-in-a-manifold-with-boundary`의 (1)–(4) ((2) **bdry S = S ∩ B** (3) 바깥쪽 (4) 끝의 경우), `components-of-a-manifold`의 (1)–(4), `counting-preimages-of-regular-values`의 (1)–(3) ((2) 겹겹이 놓인 역상 (3) 국소 상수. **M 이 콤팩트이고 y ∉ f(bdry M)**), `preimage-examples`의 (1)–(3) ((1) O(n) (2) SL_n(ℝ) (3) 원환면 T).

3단원(사드 정리): `slices-of-content-zero`의 (1)–(2), `sard-theorem-in-rn`의 (1)–(4) (**n, p ≥ 1**. (1) 콤팩트 집합 위에서 부피 0 (2) 영집합 (4) n < p), `sard-theorem-for-manifolds`의 (1)–(6) ((2) 매개화로 본 영집합 (3) **f 와 f|_B 모두의 정칙값은 조밀하다**, 콤팩트가 아니어도 된다 (4) 콤팩트 L 위의 임계점 (5) 유한 개의 사상에 공통인 정칙값 (6) m < n 이면 전사가 아니다), `sard-theorem-examples`의 (1)–(4) ((4) 원환면 위의 일차함수), `maps-from-lower-dimensional-spheres`의 (1)–(4) ((2) m < n 이고 M 이 콤팩트이면 연속함수 M → 𝕊ⁿ 은 영호모토픽).

4단원(1차원 다양체의 분류): `unit-speed-curves-in-a-one-manifold`의 (1)–(7) ((3) 비교 (4) 유일성 (5) 경계점은 끝에서만 (6) 되돌아가지 않는다 (7) 최대 곡선), `closed-one-manifold-is-a-circle`의 (1)–(3), `one-manifold-with-boundary-is-an-interval`의 (1)–(3), `boundary-points-of-a-one-manifold`의 (1)–(5) ((1) 분류 (2) **경계점은 짝수 개** (3) 짝 (4) 부호의 합), `no-smooth-retraction-onto-the-boundary`의 (1)–(3) ((1) 수축사상이 없다 (3) 연속함수의 고정점), `one-manifold-examples`의 (1)–(2).

5단원(법 2 차수와 보르수크–울람 정리): `smooth-homotopy`의 (1)–(5) ((2) 동치관계 (3) 합성 (4) 구면으로 가는 사상 (5) **과녁이 구면이고 M 이 콤팩트이면** 호모토픽은 매끄럽게 호모토픽), `homogeneity-of-manifolds`의 (1)–(2) ((1) 점 옮기기. 콤팩트 집합 밖에서는 움직이지 않는다), `mod-2-degree`의 (1)–(8) ((1) 경계에서 세기 (3) 정칙값에 따르지 않는다 (4) 호모토피 (5) 전사가 아니면 0 (6) 합성 (7) 미분동형 (8) 나누어 세기), `mod-2-degree-and-boundary`의 (1)–(4) ((1) 경계에서 온 사상은 0 (4) 연속으로도 늘릴 수 없다), `mod-2-winding-number`의 (1)–(4) ((1) 점을 움직이기 (3) 안쪽에서 세기 (4) k = 1), `odd-maps-have-odd-winding-number`의 (1)–(3), `borsuk-ulam-theorem`의 (1)–(4) ((1) 홀함수의 영점 (2) 정리 (3) 낮은 차원의 구면으로 (4) 단사인 연속함수, **차원의 불변성**), `borsuk-ulam-consequences`의 (1)–(3) ((2) 닫힌집합 k + 1개로 덮기).

6단원(방향과 브라우어 차수): `jordan-brouwer-separation-theorem`의 (1)–(6) ((1) 성분은 둘 (2) 공통 경계 (3) D ∪ M 은 경계가 있는 다양체 (4) ν (5) 감음수 (6) 반직선), `orientation-of-a-vector-space`의 (1)–(7) ((2) 기저를 고칠 때 (4) 내적으로 판정 (5) 부호 (6) 핵의 방향 (7) 직합의 방향), `oriented-manifold`의 (1)–(8) ((1) 연속 틀 (2) 매개화 (3) 방향의 개수 (4) 표준 방향 (5) 곱 (6) 초곡면과 ν (7) 역상의 방향 (8) 미분의 부호), `boundary-orientation`의 (1)–(7) ((2) 구간 (3) 1차원에서 합은 0 (4) 구간과의 곱, 두 끝 (5) 구면 (6) ν (7) 역상의 경계), `brouwer-degree`의 (1)–(7) ((1) **경계 보조정리** (2) 호모토피와 부호의 합 (3) 항등사상에서 출발한 미분동형 (4) 정칙값에 따르지 않는다 (5) 호모토피 불변 (6) 경계에서 온 사상 (7) 법 2 차수와 홀짝이 같다), `brouwer-degree-properties`의 (1)–(7) ((1) 합성 (2) 미분동형 (3) 방향을 바꿀 때 (4) 전사가 아니면 0 (5) 나누어 세기 (6) **연속함수의 차수** (i)–(v) (7) 모든 정수), `brouwer-degree-applications`의 (1)–(4) ((1) 직교행렬, 대척 사상 (−1)^{n+1} (2) 접벡터장 (3) 다항함수 (4) 고정점), `brouwer-degree-examples`의 (1)–(3) ((1) 뫼비우스 띠 (2) 콤팩트 초곡면에는 방향을 줄 수 있다 (3) 원환면의 ν 의 차수는 0).

7단원(벡터장의 지표와 푸앵카레–호프 정리): `degree-over-a-point-of-a-compact-set`의 (1)–(8) ((2) 국소 상수 (3) 호모토피 (4) 경계에서의 값 (5) 잘라내기 (6) 해가 있을 조건 (7) 부호 (8) n = 1), `degree-from-the-boundary`의 (1)–(3) (**n ≥ 2**. (2) 경계의 사상의 브라우어 차수 (3) 닫힌 공), `index-of-an-isolated-zero`의 (1)–(7) ((1)(iii) 지표의 합 (2) 비퇴화이면 sgn det Dv(z) (3) 좌표 바꾸기 (4) 비퇴화로 고치기 (5) −v 는 (−1)ⁿ 배 (6) 구면에서 읽기 (7) 평면의 예), `tangent-vector-field-on-a-manifold`의 (1)–(8) ((2) 매개화에 따르지 않는다 (3) 비퇴화 영점 (4) 유한 개 (5) 고치기 (6) 미분동형 (7) 사영 (8) −v), `tubular-neighbourhood-theorem`의 (1)–(7) ((1)–(3)은 콤팩트가 아니어도 된다. (2)(ii) E(M) 의 접공간 (4) 관 반지름이 있다 (5) 가장 가까운 점 r (6) N_ε(M) (7) M 으로 가는 사상을 매끄럽게 바꾸기), `tangent-fields-with-nondegenerate-zeros`의 (1)–(5) ((3) 행렬로 쓴 꼴 (4) 조밀 (5) 있다), `poincare-hopf-theorem`의 (1)–(6) ((2) 지표의 합 = I(M). **영점이 유한 개**이면 되고 비퇴화일 필요가 없다 (3) 미분동형 불변 (4) 영점이 없으면 I(M) = 0. 역은 말하지 않는다 (5) 나누어 더하기 (6) 경계에서 바깥쪽을 향하는 벡터장), `index-sums-of-manifolds`의 (1)–(7) ((1) 구면 (2) 홀수 차원이면 0 (3) 곱 (4) 원환면 (5) O(n), SO(n)), `gauss-map-degree-and-index-sum`의 (1)–(4) ((3) I(M) = (1 + (−1)^{n−1}) deg ν. **M 의 차원은 n − 1** 이다).

8단원(모스 함수): `smooth-division-lemma`의 (1)–(3) ((1) 매개변수가 있는 적분 (2) 한 번 (3) 두 번. U 는 p 에 대해 별 모양), `nondegenerate-critical-point`의 (1)–(7) ((2) H₁ = SᵀH₂S (3) (−1)^λ det H > 0 (5) 고립, 콤팩트이면 유한 개 (6) 극소 ⇔ λ = 0, 극대 ⇔ λ = m (7) 옮기기), `morse-functions-exist`의 (1)–(5) ((1) grad_M f (3) f_a 가 모스 함수 ⇔ a 는 π_f 의 정칙값 (4) 조밀 (5) 콤팩트이면 열려 있다, 고른 근사), `morse-lemma`의 (1)–(4) ((1) f(p) + Q_λ (2) 역 (3) 지수가 모양을 정한다 (4) 대칭행렬을 매끄럽게 분해하기), `morse-functions-and-index-sum`의 (1)–(5) ((2) **I(M) = Σ(−1)^λ c_λ** (3) 임계점의 개수 (4) 곡면 (5) −f), `morse-function-examples`의 (1)–(6) ((1)(2) 구면 (3) 원환면 (4) 변수를 나눈 합 (5) 원의 곱 (6) 원숭이 안장).
