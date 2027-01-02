# 함수해석 (`functional-analysis`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`. 선행 강의 '힐베르트 공간과 함수해석 입문'(`hilbert-spaces-intro.md`)의 표기를 그대로 잇는다.

## 강의 전체에서 지킨 것

- 함수해석(대학원, 8개 단원 61개 항목. `cycle-around-a-compact-set` 만 complex-analysis 이고 나머지는 functional-analysis). **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택과 의존 선택 포함)를 쓰지 않았다.** "선택 없이는 안 된다"를 이 사이트의 말로 쓰지 않는다.
- **일반 정리의 가정은 "정렬 가분"이다.** 정렬할 수 있는 조밀한 부분집합이 있다는 뜻이고(`well-orderably-separable-space`) 이 강의가 정한 말이다. 가분이면, 정렬할 수 있으면, 선택함수가 있으면 정렬 가분이다((1)). ∅ 은 정렬 가분이고 가분은 아니다. 대부분의 항목은 마지막 번호가 "(가분인 경우)"이고 거기서는 가정이 없다.
- **정렬 가분이 어느 공간의 가정인지 정리마다 다르다**(X 인가, Y 인가, X′ 인가). X 가 정렬 가분이어도 X′ 이 그렇다고 쓰지 않는다. 아래 목록에서는 **[X]** 처럼 적는다. [없음]은 그런 가정이 없다는 뜻이다.
- **바나흐 공간은 칸토어 완비인 노름공간**이고 "완비"는 코시 수열의 뜻이다(앞 강의와 같다). 정렬 가분이면 둘이 같다(`closed-sets-selection-theorem` (4)).
- 𝕂 는 ℝ 이거나 ℂ. **바나흐 대수, C*-대수, 정규작용소의 함수 계산은 ℂ 위에서만** 한다. 자기수반작용소의 함수 계산과 스펙트럼 정리는 𝕂 = ℝ 도 된다.
- **쌍대공간은 X′, 쌍대작용소는 T′, 수반작용소는 T\*.** 앞 강의는 X′ 를 쓰지 않고 𝓛(X, 𝕂) 로 썼다. T* 는 힐베르트 공간의 수반작용소와 C*-대수의 a* 에만 쓴다.
- ℂ 위의 벡터공간의 볼록집합과 극점은 스칼라를 ℝ 로 제한해 본다.
- **고르는 일은 정해진 정렬로 한다.** 정렬된 조밀한 집합 (D, ⪯) 하나를 정하면 나머지가 그것으로 정해지게 쓴다. "각 n 마다 고른다"를 쓰지 않는다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 정렬된 조밀한 집합 | $(D, \preceq)$ | `well-orderably-separable-space`. 유한열 전체는 W^{<ω} |
| 쌍대공간, 두 번 쌍대공간 | $X'$, $X''$ | X′ = 𝓛(X, 𝕂)(`norm-preserving-extension-theorem`), X″ = (X′)′(`bidual-and-reflexive-space`) |
| 표준 사상 | $J_X : X \to X''$ | `bidual-and-reflexive-space`. 완비화의 J(앞 강의, `cyclic-vectors-and-multiplication-form` (2))와 다르다. **아래첨자를 붙인다** |
| 쌍대작용소 | $T' : Y' \to X'$ | `adjoint-between-banach-spaces`. (T′g)(x) = g(Tx). 켤레가 없다. 힐베르트 공간에서 T* 와의 관계는 (8) |
| 몫노름, 표준 몫사상, 내려온 작용소 | $X/M$, $\lVert \cdot \rVert_{X/M}$, $\pi_M$, $\widetilde{T}$ | `quotient-of-a-normed-space`. M 은 닫힌 부분공간 |
| 소멸 부분공간 | $\operatorname{Ann}_{X'}(S)$, $\operatorname{Ann}_X(N)$ | `annihilator-in-the-dual-space`. 아래첨자는 **결과가 사는 공간** |
| 게이지 | $p_A$ | `separation-of-convex-sets-in-a-normed-space` (1) |
| 닫힌 단위 공 | $B_X$, $B_{X'}$, $B_{X''}$ | 4단원부터. 열린 공은 B(x, r) |
| 반노름족, 범함수족의 위상 | $\mathcal{T}_{\mathcal{P}}$, $\mathcal{T}_\Phi$, $U(x; F, \varepsilon)$ | `locally-convex-topology` |
| 약위상, 약*위상 | $\mathcal{T}_{\mathrm{w}}(X)$, $\mathcal{T}_{\mathrm{w}*}(X')$ | `weak-and-weak-star-topology`. 수렴의 화살표는 쓰지 않고 말로 적는다 |
| 점마다 수렴하는 위상, 좌표 | $\mathbb{K}^S$, $\operatorname{ev}_s$, $W_{\prec w}$ | `compactness-of-a-product-over-a-well-ordered-set` |
| 극점의 집합 | $\operatorname{ext} K$ | 볼록집합 강의 `extreme-point` 의 표기 그대로 |
| 양이고 L(1) = 1 인 범함수의 집합 | $\mathsf{M}(Z)$ | `invariant-positive-functional`. C(Z, ℝ)′ 의 부분집합. 곱셈 작용소 𝖬_a 와 글꼴이 같다 |
| 프레드홀름 지표 | $\operatorname{ind}(T)$ | `fredholm-operator`. dim Ker T − (상의 여차원) |
| 리스 이론의 사슬 | $S = \lambda i_X - K$, $N_k$, $R_k$ | `riesz-theory-of-compact-operators`. N_k = Ker S^k, R_k = Ran S^k. 그 항목들에서만 |
| 대수의 스펙트럼, 왼쪽 곱셈, 생성된 닫힌 부분대수 | $\operatorname{Sp}_A(a)$, $L_a$, $\operatorname{alg}(S)$ | `banach-algebra`. 작용소의 Sp(T) 는 Sp_{𝓛(X)}(T) 와 같다((4)(i)). L_a 의 L 은 공간이 아니다 |
| 스펙트럼 반지름 | $\operatorname{spr}(a)$ | `spectral-radius-in-a-banach-algebra`. 행렬의 spr(A)(수치해석 입문)와 (5)(v)에서 일치 |
| 바나흐 공간값 적분 | $\int_a^b f$, $\int_\Gamma f$, $\int_{\boldsymbol{\Gamma}} f$ | `integral-of-a-banach-valued-function`. 연속함수의 리만 합의 극한. 𝚪 는 닫힌 경로열의 유한 열(`plane-topology.md`) |
| 정칙함수의 대수, 정칙 함수 계산 | $\mathcal{O}(U)$, $f(a)$ | `holomorphic-functional-calculus`. U 는 Sp_A(a) 를 포함하는 열린집합 |
| 리스 사영 | $P_\sigma$ | `riesz-projection`. σ 는 스펙트럼의 분리된 조각 |
| 곱셈적 범함수의 공간 | $\operatorname{Mult}(A)$ | `character-of-a-commutative-banach-algebra`. 원소는 χ |
| 겔판트 변환 | $\hat{a}$ | `gelfand-transform`. â(χ) = χ(a). 푸리에 계수 f̂(n) 와 모자가 같다 |
| 연속 함수 계산 | $f(b)$, $f(T)$ | `c-star-algebra` (7), `continuous-functional-calculus-for-self-adjoint-operators`, `functional-calculus-for-normal-operators`. 정칙 함수 계산과의 일치는 뒤의 두 항목 (7), (2) |
| 작용소의 순서 | $A \ge o$, $A \le B$ | `continuous-functional-calculus-for-self-adjoint-operators`. 자기수반을 포함한다 |
| 제곱근, 절댓값, 양·음의 부분 | $\sqrt{A}$, $\lvert T \rvert$, $T_+$, $T_-$ | `square-root-and-polar-decomposition`. T = T₊ − T₋ |
| 스펙트럼 족 | $(E_t)_{t \in \mathbb{R}}$, $E_{\lambda-}$ | `spectral-theorem-for-bounded-self-adjoint-operators`. **오른쪽 연속**. 왼쪽 연속으로 정하는 책과 식이 다르다 |

## 용어

- **부분선형 범함수**는 음의 값도 된다. **반노름**은 𝕂-동차이고 0 이상이다(`sublinear-functional-and-seminorm`). **p 에 눌린 연장**은 `hahn-banach-for-sublinear-functionals`.
- **반사적**(`bidual-and-reflexive-space`)은 J_X 가 **전사이고 노름을 지키는 것**이다. X 가 정렬 가분이면 전사만 보면 된다((1)). `milman-pettis-theorem` (1)은 [없음]으로 전사까지만 준다.
- **고르게 볼록하다**는 `uniformly-convex-space`. ℓ^p(I) 는 2 ≤ p < ∞ 만 보였고 1 < p < 2 는 진술에 없다((2)).
- **보완된다**, **닫힌 여공간**(`complemented-subspace`): X 가 M 과 닫힌 N 의 내부 직합이면 N 이 M 의 닫힌 여공간이고, 유계 사영의 상이면 보완된다. M 이 닫혀 있다는 것은 닫힌 여공간의 정의에 없다.
- **국소볼록공간**의 정의에 하우스도르프를 넣지 않았다. 필요한 정리는 진술에 적는다. 반노름족이 **점을 가른다**는 x ≠ 0 마다 p(x) > 0 인 p 가 있다는 것이다.
- **약하게 수렴, 약*수렴**은 그 위상에서의 수렴이다. 힐베르트 공간의 수열에서는 앞 강의의 `weak-convergence-in-a-hilbert-space` 와 같다(`weak-and-weak-star-topology` (1)).
- **극집합**(`extreme-point-of-a-compact-convex-set`)은 볼록일 필요가 없다. **아핀** 사상은 볼록집합 K → K 의 것이다(`markov-kakutani-theorem`).
- **양의 범함수**는 음이 아닌 함수에서 0 이상인 것이다. 5단원은 C(Z, ℝ), 8단원은 C(K, 𝕂) 위의 것이다.
- **콤팩트 작용소**는 앞 강의대로 유계집합의 상이 **완전유계**인 것이다. 폐포가 콤팩트라는 판정은 `totally-bounded-sets-and-compact-operators` (3)이고 공역이 완비이고 정렬 가분일 때이다.
- **프레드홀름 작용소**(`fredholm-operator`)는 핵이 유한차원, 상이 닫혀 있고 여차원이 유한인 것이다. 상이 닫혀 있다는 것이 저절로 나오는 경우는 (1). **준역**은 i − ST, i − TS 가 **유한 계수**인 S 이다(콤팩트가 아니다. 콤팩트만으로 충분하다는 것이 `atkinson-theorem`).
- **바나흐 대수**(`banach-algebra`)는 ℂ 위의 것이고 1 이 있으며 ‖1‖ = 1 이고 {0} 이 아니다. **닫힌 부분대수**는 1 을 품는다.
- **U 안에서 S 를 한 번 감는다**는 `holomorphic-functional-calculus`, 그런 경로열의 존재는 `cycle-around-a-compact-set` (1).
- **곱셈적 범함수**(character)의 정의는 연속을 요구하지 않는다. 저절로 연속이다((1)). 영어 이름은 같지만 군의 지표와 다르고 확률의 특성함수와도 다르므로 본문에서 "지표"라 부르지 않는다.
- **자기수반, 정규, 유니터리 원소**는 `c-star-algebra`. 𝓛(H) 의 유니터리 원소는 **전사인** 유니터리 사상이다(사이트의 유니터리 사상은 전사가 아니어도 된다). **\*-준동형**은 1 을 1 로 보내고, 연속은 정리이다((8)).
- **양의 작용소**는 자기수반을 포함한다. 선형대수 3 과 양자 정보의 "양의 준정부호"에 해당한다. **부분등거리 작용소**는 `square-root-and-polar-decomposition` (3).
- **특잇값**은 콤팩트 작용소 T 의 |T| 의 0 이 아닌 고윳값이다(같은 항목 (6)). 0 은 특잇값이 아니다.
- **스펙트럼 정리**의 세 꼴: 스펙트럼 족(`spectral-theorem-for-bounded-self-adjoint-operators`), 곱셈 작용소 꼴(`cyclic-vectors-and-multiplication-form`. 모델은 C(K, 𝕂) 의 **추상적인 완비화**이고 L²(μ) 가 아니다), 콤팩트 정규작용소의 고유공간 꼴(`functional-calculus-for-normal-operators` (8)).

### 다른 강의와 겹치는 이름

- **같은 이름의 다른 정리**
  - 열린 사상 정리·고른 유계 원리·닫힌 그래프 정리: 가분인 것은 앞 강의의 `open-mapping-theorem-for-bounded-operators`, `uniform-boundedness-principle`, `closed-graph-theorem`, 정렬 가분인 것은 여기의 `three-principles-of-banach-spaces` (3), (1), (5). `open-mapping-theorem` 은 정칙함수의 것이다.
  - 한–바나흐: 가분인 것 `hahn-banach-theorem`, 정렬 가분인 것 `norm-preserving-extension-theorem`, 부분선형 꼴 `hahn-banach-for-sublinear-functionals`. 프레드홀름 양자택일: 힐베르트 `fredholm-alternative`, 바나흐 `fredholm-alternative-in-a-banach-space`.
  - 분리 정리와 크레인–밀만: ℝⁿ 의 것은 볼록집합 강의, 무한 차원은 여기의 `separation-of-convex-sets-in-a-normed-space`, `krein-milman-theorem`.
  - 헬리: 여기의 **헬리의 보조정리**는 `helly-lemma-for-functionals`(유한 개의 범함수의 값), 볼록집합의 헬리의 정리는 `helly-theorem`, 분포함수의 헬리의 선택 정리는 `helly-selection-theorem`.
  - 리스: 리스 보조정리, 리스 표현 정리, 리스–피셔 정리(앞 강의와 르베그 강의)에 **리스 이론**(콤팩트 작용소)과 **리스 사영**이 더해진다. 리스–마르코프 정리는 없다.
  - **마르코프–가쿠타니 정리**(교환하는 아핀 사상들의 공통 고정점)는 집합값 함수의 카쿠타니 고정점 정리가 아니다. **슈어 성질**(`schur-property-of-l1`)은 슈어 보조정리·슈어 삼각화와 관계없다.
- **T′**: `self-adjoint-operator`, `hilbert-space-adjoint`, `compact-operator` 와 이 강의의 `cyclic-vectors-and-multiplication-form` (3)에서는 **둘째 작용소**의 이름이고 쌍대작용소가 아니다. `banach-algebra` (5)(i)과 `c-star-algebra` (7), (8)의 A′ 도 쌍대공간이 아니라 둘째 대수이다.
- **지표**: ind(T) 는 부분군의 지수, 벡터장의 영점의 지표 ind_z(v)(미분위상 입문)와 다르다.
- **Ann**: 가군의 Ann_R(M) 은 환의 부분집합이다(`modules-over-euclidean-domains.md`).
- **𝒪**: 𝒪(U) 는 정칙함수의 대수이고 수환 𝒪_K, 궤도 𝒪(σ) 와 다르다.
- **∗**: ℓ¹(ℤ) 의 합성곱은 `banach-algebra` (4)(iv)에서 정한다. 덧셈 조합론·푸리에 급수의 합성곱과 정의역이나 상수가 다르다.
- **P_σ**: 순열행렬 P_σ(선형대수 3)와 다르다. **E_t**: 스펙트럼 족의 사영이고 기댓값이 아니다. **𝖲₊, 𝖲₋, 𝖬_a** 는 앞 강의의 것이다.
- **불변인 평균**: `invariant-positive-functional` 의 T-불변인 L ∈ 𝖬(Z) 는 `uniquely-ergodic-map` 의 불변 평균과 같은 조건이다. 둘 다 측도로 적지 않는다.
- **약한 수렴**: 측도론적 확률론의 것(`weak-convergence-of-distribution-functions`)은 분포함수의 말이고 노름공간의 약한 수렴·약\*수렴과 잇는 진술이 없다.
- **가쿠타니**: 측도론적 확률론의 가쿠타니의 정리(`kakutani-product-martingale-theorem`)는 마르코프–가쿠타니 정리와 다르다.

## 증명되어 번호로 인용하는 것

[ ] 안은 정렬 가분을 요구하는 공간이다. "[X 바나흐]"는 정렬 가분인 바나흐 공간이라는 뜻이다.

함수해석 1단원(한–바나흐 정리와 분리)에서 증명되어 번호로 인용하는 것: `well-orderably-separable-space`의 (1)–(7) ((1) 충분한 조건 (2) 열린집합에서 min(D ∩ U) (3) 조밀한 상 (4) 곱과 유한열 (5) 생성하는 집합 (6) I 를 정렬할 수 있으면 ℓ^p(I)(p < ∞), c₀(I) (7) ℝ 을 정렬할 수 있으면 ℓ^∞(ℕ) 과 가분인 X 의 X′), `closed-sets-selection-theorem`의 (1)–(6) ([X 완비] (1) 닫힌집합의 선택함수 (2) 가까운 점 (3) 닫힌 부분집합 (4) 완비 ⇔ 칸토어 완비, 닫힌 부분공간 (5) 연속인 전사의 오른쪽 역함수, 연속은 아니다), `sublinear-functional-and-seminorm`의 (1)–(6) ((3) 누르기의 두 꼴 (4) 연속 (5) 반노름 만들기 (6) 하한으로 합치기), `hahn-banach-for-sublinear-functionals`의 (1)–(6) (𝕂 = ℝ. (1) 벡터 하나 [없음] (2) 정렬된 집합 (3) 전체 (4) [V], p ≤ c‖·‖ (5) 나올 수 있는 값 [α(v), β(v)]), `norm-preserving-extension-theorem`의 (1)–(7) ([X], 바나흐가 아니어도 된다. (1) 반노름에 눌린 연장 (2) 노름을 지키는 연장 (3) 노름을 재는 범함수 (4) 부분공간과 점, 조밀성 (5) 유한 개의 값 (6) 한꺼번에 고르는 함수), `separation-of-convex-sets-in-a-normed-space`의 (1)–(6) ((1) 게이지 [없음], (2)–(5) [X] (2) 열린 것과 볼록집합 (3) 콤팩트와 닫힌 것 (4) 닫힌 반공간의 교집합 (5) 균형인 닫힌 집합), `banach-limit`의 (1)–(5) (실수열. (3) 존재 [ℓ^∞(ℕ)] (4) 상극한과 하극한 사이, ℓ¹ 에서 오지 않고 곱셈적이 아니다 (5) 거의 수렴).

함수해석 2단원(쌍대공간과 반사성)에서 증명되어 번호로 인용하는 것: `quotient-of-a-normed-space`의 (1)–(7) ((1) 몫노름과 몫위상 (2) 작용소가 내려온다 (3) 몫의 정렬 가분과 바나흐 (4) 유한차원 몫 [없음] (5) M 과 X/M 이 바나흐이면 X 도 [없음] (6) X 는 ℓ¹ 의 몫), `annihilator-in-the-dual-space`의 (1)–(6) ((2) (X/M)′ ≅ Ann_{X′}(M) [없음] (3) M′ ≅ X′/Ann_{X′}(M), 두 번 취하면 생성의 폐포 [X] (4) 거리 [X] (5) 힐베르트 공간), `bidual-and-reflexive-space`의 (1)–(7) ((1) ‖J_X x‖ ≤ ‖x‖, 등호 [X] (2) 유한차원 (3) 반사적이면 바나흐 (4) 옮기기와 곱 (5) 모든 힐베르트 공간 [없음] (6) 노름이 이루어지는 벡터 [X′]), `permanence-of-reflexivity`의 (1)–(5) ((1) 닫힌 부분공간 [X] (2) 쌍대 [없음] (3) 거꾸로 [X 바나흐, X″] (4) 몫 [X, X′]), `helly-lemma-for-functionals`의 (1)–(3) ([없음]), `uniformly-convex-space`의 (1)–(5) ([없음] (2) 내적공간, ℓ^p(I)(2 ≤ p < ∞) (3) 가장 가까운 점 하나 (4) 노름이 이루어지는 점 하나 (5) 아닌 예), `milman-pettis-theorem`의 (1)–(3) ((1) 고르게 볼록한 바나흐 공간의 J_X 는 전사 [없음] (3) 반사적 [X]), `reflexivity-examples`의 (1)–(5) ((1) ℓ^p(I), 1 < p < ∞ [없음] (2) c₀(I)″ = ℓ^∞(I), I 가 무한이면 c₀ 는 반사적이 아니다 (3) C([a, b]) (4) ℓ¹, ℓ^∞ [ℓ^∞(I)] (5) 유한한 I).

함수해석 3단원(범주와 닫힌 상)에서 증명되어 번호로 인용하는 것: `baire-category-in-well-orderably-separable-spaces`의 (1)–(5) ([완비 거리공간]), `three-principles-of-banach-spaces`의 (1)–(8) ([X 바나흐]. (1) 고른 유계 원리와 점마다의 극한 (2) 어림해에서 정확한 해로 — Y 의 완비를 가정하지 않는다 (3) 열린 사상 정리와 역작용소, Y 바나흐 (4) 닫힌 상의 판정 (5) 닫힌 그래프 정리, **[Y] 도** (6) 따로따로 연속인 쌍선형 (7) 닫힌 직합의 사영은 유계), `weakly-bounded-sets-are-bounded`의 (1)–(4) ([X], 완비가 아니어도 된다), `complemented-subspace`의 (1)–(8) ((1) 유계 사영과 닫힌 여공간 [없음] (2) 닫힌 여공간이면 보완된다 [X 바나흐] (3) 유한차원 [X] (4) 유한 여차원 [없음] (5) 힐베르트 공간 (6) 상이 닫혀 있을 조건 [X 바나흐], Y 바나흐 — (i) 상이 **정렬 가분인** 닫힌 여공간을 가질 때 (ii) 여차원이 유한할 때 (7) 한쪽 역 [없음]), `null-sequences-are-not-complemented`의 (1)–(3) (c₀(ℕ) ⊆ ℓ^∞(ℕ). (3)(iv)만 [ℓ^∞(ℕ)]), `adjoint-between-banach-spaces`의 (1)–(9) ((1) ‖T′‖ ≤ ‖T‖, 등호 [Y] (2) (ST)′ = T′S′ (3) T″J_X = J_Y T (4) 핵과 상 (5)(6) 전사와 아래에서 어림 (7) Sp(T′) = Sp(T) [X 바나흐] (8) T* 와의 관계), `closed-range-theorem`의 (1)–(4) ([X, Y 바나흐], 쌍대의 정렬 가분은 필요 없다. (1) 네 조건의 동치 (2) 핵과 여핵의 차원 (3) 전사).

함수해석 4단원(국소볼록공간과 약한 위상)에서 증명되어 번호로 인용하는 것: `locally-convex-topology`의 (1)–(7) ((1) 기저와 연산 (2) 수열 (3) 하우스도르프 ⇔ 점을 가른다 (4) 연속인 선형사상 (5) 𝒯_Φ, (ii) 연속인 범함수는 span Φ (6) 반노름이 수열이면 거리 (7) 부분공간, 볼록집합의 폐포), `weak-and-weak-star-topology`의 (1)–(9) ((1) 수열 (2) 하우스도르프(약위상은 [X]) (3) 연속인 범함수, (iii) X′ 의 두 위상이 같다 ⇔ J_X 가 전사 (4) 작용소의 연속 (5) 부분공간 [X] (6) 차원 (7) 공, 하극한, 구면의 폐포 (8) 유계집합에서는 조밀한 족으로 충분), `mazur-theorem`의 (1)–(4) ([X]), `compactness-of-a-product-over-a-well-ordered-set`의 (1)–(4) (**닫힌구간과 원판의 곱만.** (1) 구간 (2) 닫힌집합의 사전식 최소점 (3) 원판 (4) ℕ), `banach-alaoglu-theorem`의 (1)–(5) ([X]. (1) B_{X′} 은 약*콤팩트 (2) 반노름 꼴 (3) 유계이고 약*닫힌 집합, 선택함수 (4) X 가 바나흐일 때의 판정), `goldstine-theorem-and-weak-compactness`의 (1)–(6) ((1) J_X(B_X) 는 B_{X″} 에서 약*조밀 [없음] (2) B_X 가 약콤팩트이면 반사적 [X] (3) 거꾸로 [X′] (5) 가장 가까운 점), `metrizability-of-the-dual-ball`의 (1)–(5) ((1) 유계집합의 약*위상을 주는 거리 (2) X 가 가분이면 약*수렴하는 부분수열 (3) X′ 이 가분이면 X 도 [X] (4) 반사적이고 X′ 이 가분이면 약하게 수렴하는 부분수열 (5) 거꾸로), `schur-property-of-l1`의 (1)–(4).

함수해석 5단원(극점과 고정점)에서 증명되어 번호로 인용하는 것: `extreme-point-of-a-compact-convex-set`의 (1)–(4) (점을 가르는 Φ 를 정렬할 수 있을 때. (1) 닫힌 극집합에서 극점 고르기 (2) 바우어의 최대 원리 (3) K 에서 두 위상이 같다), `krein-milman-theorem`의 (1)–(4) ((2) 쓰기 좋은 꼴 (i) X′ 의 약*콤팩트 [X] (ii) 약콤팩트 [X, X′] (iii) 노름콤팩트 [X]), `milman-converse-theorem`의 (1)–(3) ((1)(2) 정렬 가정 없음 (3) 정렬할 수 있는 Φ), `extreme-points-of-unit-balls`의 (1)–(6) (I ≠ ∅. (6) c₀(I)(I 무한), C([0, 1], ℝ) 는 정렬 가분인 공간의 쌍대가 아니다), `markov-kakutani-theorem`의 (1)–(3) (하우스도르프 국소볼록공간. 정렬 가정 없음), `invariant-positive-functional`의 (1)–(5) (Z ≠ ∅ 콤팩트. (1) 가분인 콤팩트 거리공간이면 C(Z, ℝ) 는 가분 (2) 𝖬(Z) 는 약*콤팩트 볼록 [C(Z, ℝ)] (3) 교환하는 사상들에 불변인 범함수 (4) 극점 (5) 가분인 경우).

함수해석 6단원(콤팩트 작용소와 프레드홀름 작용소)에서 증명되어 번호로 인용하는 것: `totally-bounded-sets-and-compact-operators`의 (1)–(5) ((2) 폐포가 콤팩트 ⇔ 완전유계 [완비] (3) 콤팩트 작용소의 판정 (4) 약한 수렴을 노름 수렴으로 [X]), `schauder-theorem-on-adjoints`의 (1)–(5) ((1) K 가 콤팩트이면 K′ 도 [없음] (2) 거꾸로, J_Y 가 노름을 지킬 때 (3) 유한 계수 (4) 힐베르트 공간), `riesz-theory-of-compact-operators`의 (1)–(7) ((1) [없음], (2)–(6) [X 바나흐] (2) 상이 닫혀 있다 (3) 사슬이 함께 멈춘다 (4) X = N_p ⊕ R_p (5) 단사 ⇔ 전사 ⇔ 가역 (6) 핵의 차원 = 상의 여차원), `fredholm-alternative-in-a-banach-space`의 (1)–(5) ([X 바나흐], λ ≠ 0. (1) 풀릴 조건 (2) 네 차원이 같다 (3) 양자택일 (4) 적분방정식), `spectrum-of-a-compact-operator`의 (1)–(6) ((2)(5) [X 바나흐] (3) 무한차원이면 0 이 든다), `fredholm-operator`의 (1)–(7) ((1) 닫힌 상은 저절로 [X 바나흐], Y 바나흐 (2) 간단한 경우 (3) λi − K 의 지표는 0 (4) ind(T′) = −ind(T) [X, Y 바나흐] (5) 직합으로 나누기 (6) 힐베르트 공간 [없음]), `atkinson-theorem`의 (1)–(4) ((1) 준역 [X 바나흐], Y 바나흐 (2)(3) 콤팩트만큼 모자란 역 [X, Y 바나흐]), `stability-of-the-fredholm-index`의 (1)–(6) ([X 바나흐], Y, Z 바나흐. (1) 곱의 지표 (2) 작은 섭동 (3) 콤팩트 섭동 (4) 연속인 길 (5) 지표 0 ⇔ 가역 + 유한 계수), `fredholm-index-examples`의 (1)–(5) (ℓ^p(ℕ), 1 ≤ p < ∞. (1) **ind 𝖲₊^k = −k, ind 𝖲₋^k = k** (4) 밀기의 다항식 (5) 가역인 것과의 거리).

함수해석 7단원(바나흐 대수)에서 증명되어 번호로 인용하는 것: `banach-algebra`의 (1)–(7) ((2) 노이만 급수, 가역원은 열린집합, 스펙트럼은 콤팩트, 분해 등식, ab 와 ba (3) 다항식의 스펙트럼 (4) 예: 𝓛(X), C(K, ℂ), 행렬, ℓ¹(ℤ) (5) 준동형과 닫힌 부분대수의 스펙트럼 (6) alg(S) (7) 아이디얼), `spectral-radius-in-a-banach-algebra`의 (1)–(5) ([없음]. (1) **스펙트럼은 공집합이 아니다** (2) 스펙트럼 반지름 공식 (3) 겔판트–마주르 (4) 교환하는 두 원소 (5)(iv) 작용소 (v) 행렬), `integral-of-a-banach-valued-function`의 (1)–(5) ([없음]. (2) 기본 성질 (3) 미적분의 기본정리 (4) 경로 적분 (5) 순서 바꾸기), `cycle-around-a-compact-set`의 (1)–(3) ((1) 존재 (3) 코시 적분 공식), `holomorphic-functional-calculus`의 (1)–(6) ((2) 준동형과 교환, (iv) 부분대수 B 에서는 Sp_B(a) ⊆ U 가 필요 (3) 극한과 멱급수 (4) 스펙트럼 사상 정리 (5) 합성 (6) **연속인** 준동형, 고유벡터), `riesz-projection`의 (1)–(5) ([없음]. (1) 사영 (2) Sp(T|_E) = σ (3) 고립된 점 (4) 고윳값이 되는 때 (5) 자기수반이면 고유공간으로의 직교사영), `character-of-a-commutative-banach-algebra`의 (1)–(7) ((1) χ(a) ∈ Sp_A(a), 노름 1 [없음] (2) 몫대수 (3)–(5) [A] 아이디얼을 죽이는 χ, 스펙트럼 = 값의 집합, 극대 아이디얼 (6) 약*콤팩트 [A]), `gelfand-transform`의 (1)–(6) ((1)–(3) [A] (3) 노름을 지킨다 ⇔ ‖a²‖ = ‖a‖² (4) C(K, ℂ) (5) 생성원 하나), `wiener-lemma`의 (1)–(5) ([없음]. (1) Mult(ℓ¹(ℤ)) 는 𝕋 (3)(4) 위너 보조정리 (5) 위너–레비).

함수해석 8단원(스펙트럼 정리)에서 증명되어 번호로 인용하는 것: `stone-weierstrass-theorem`의 (1)–(6) (아무 콤팩트 공간 K [없음]. (3) 실수 (4) 복소수, 켤레에 닫힘 (5) 공통 영점이 있을 때 (6) 다항함수), `c-star-algebra`의 (1)–(8) ((2) ‖a*‖ = ‖a‖ (3) 정규이면 spr(a) = ‖a‖ (4) 스펙트럼의 자리 (5) 닫힌 *-부분대수에서 스펙트럼이 같다 (6) 가환인 경우의 겔판트 정리 [A] (7) 정규원소의 연속 함수 계산 **[없음]** (8) *-준동형은 노름을 늘리지 않고 단사이면 지킨다), `continuous-functional-calculus-for-self-adjoint-operators`의 (1)–(7) (H ≠ {0}, 𝕂 = ℝ 도. (2) f(T) (3) 수반과 순서 (4) 교환과 불변 부분공간 (5) 스펙트럼과 고유벡터 (6) 합성 (7) 정칙 함수 계산과 일치), `square-root-and-polar-decomposition`의 (1)–(7) ((1) √A (2) |T| (3) 부분등거리 (4) **극분해**와 유일성 (5) T₊, T₋ (6) 콤팩트 작용소의 특잇값 (7) 실행렬의 것과 일치), `spectral-theorem-for-bounded-self-adjoint-operators`의 (1)–(6) ([없음]. (1) 줄어드는 양의 작용소의 극한 (2) 스펙트럼 족 (3) 리만–스틸체스 꼴의 합, **t₀ < min Sp(T)** (4) 작용소와 스펙트럼 족의 일대일 대응 (5) 스펙트럼과 고윳값 (6) 고유벡터의 기저), `cyclic-vectors-and-multiplication-form`의 (1)–(6) ((2) 곱셈 작용소 꼴 (3) ⟨T^n x, x⟩ 가 정한다 (4) H 가 가분이면 순환 부분공간으로 나뉜다 (5) 교환하는 작용소 (6) 고유공간은 1차원), `functional-calculus-for-normal-operators`의 (1)–(8) (ℂ. (2) 앞의 것들과 일치 (3) 고유벡터, 고립된 점 (4) 순서 (5) 스펙트럼으로 하는 분류, 분해 작용소의 노름 (6) 유니터리의 로그 (7) 푸글리드–퍼트넘 (8) 콤팩트 정규작용소, (iii) H 가 가분이면 기저).

## 다루지 않은 것과 조심할 것

- **없는 것**: 리스–마르코프 정리(C(K)′ 을 측도로), L²(μ) 꼴의 스펙트럼 정리와 보렐 함수 계산, 유계가 아닌 작용소, 콤팩트 공간을 임의로 곱하는 일반 티호노프 정리, 에베를라인–시물리안 정리, 제임스의 정리, 근사 성질, 초함수, 일반 C*-대수의 겔판트–나이마르크 정리, 1 < p < 2 인 ℓ^p 의 고른 볼록성.
- **스펙트럼 정리를 인용할 때 측도를 쓰지 않는다.** x 에 딸린 것은 양의 범함수 ℓ_x(f) = ⟨f(T)x, x⟩ 이다.
- **약콤팩트에서 약하게 수렴하는 부분수열을 바로 꺼내지 않는다.** `metrizability-of-the-dual-ball` (2), (4)의 가분 가정을 확인한다.
- `three-principles-of-banach-spaces` (5)는 Y 의 정렬 가분도 쓰고 (3)은 쓰지 않는다. 닫힌 그래프를 쓰기 전에 확인한다.
- "C*-대수에서만 스펙트럼이 부분대수에 따라 바뀌지 않는다"고 읽지 않는다. 일반 바나흐 대수의 닫힌 부분대수에서는 포함 관계 Sp_A(b) ⊆ Sp_B(b) 만 있고(`banach-algebra` (5)(ii)), Sp_A(b) 의 원소가 모두 실수이면 같다((iv)).
