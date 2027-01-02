# 집합론 2: 서수와 기수 (`set-theory-2`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 앞 강의의 것(𝒲(X), [p], H(X), ⪯_lex, "짧다", Par, 선택함수)은 `set-theory-size-order-choice.md`, 이 사이트에 없는 도구는 `missing-tools.md`.

## 강의 전체에서 지킨 것

- 8단원 60개 항목이다. 분야는 logic-foundations 57개, linear-algebra(`hamel-basis`), topology(`bernstein-set`), measure-theory(`no-total-measure-on-countable-ordinals`) 하나씩이다.
- **서수는 늘 "X 의 서수", 곧 H(X) 의 원소이다.** 치환 공리를 받아들이지 않으므로 "모든 서수"를 한꺼번에 말하지 않고, 폰 노이만 서수를 서수의 정의로 쓰지 않는다. 교재에서 α 자신이 하는 일은 H(X)_{≺α} 가, ω₁ 이 하는 일은 H(ℕ) 이 한다. 폰 노이만 서수는 7단원에서만 쓰고 "서수"로 줄이지 않는다.
- **큰 것의 존재를 말하지 않는다.** ℵ_ω 는 "ℵ_ω 가 H(X) 에 있으면" 꼴로만 쓴다. α + 1, κ⁺, ℵ_α, sup A 도 H(X) 안에 없을 수 있다. 모자라면 X 를 키운다(`nested-hartogs-sets`, `no-longest-well-ordered-set` (4), `self-pairing-set` (6)).
- **선택 공리를 쓰지 않는다.** 정렬, 함수로 주어진 족, 선택함수를 정리의 가정에 드러낸다. 다른 책의 정리를 생각하고 인용하면 가정이 모자라기 쉽다(아래 "인용할 때 조심할 것"). "선택 없이는 안 된다"고 쓰지 않고, 무모순성과 독립성은 문헌의 서술로만 적는다.
- **연속체 가설은 두 문장의 이름일 뿐이다.** (CH)도 (CHω)도 그 부정도 받아들이지 않는다.
- 새로 받아들이는 사실은 없다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| X 의 서수, 순서 | α ∈ H(X), ⪯, ≺ | `order-type-in-a-hartogs-set`. 앞 강의의 ⪯_H 에서 **아래첨자 H 를 뺀다**. H(X)_{≺α} 는 α 보다 작은 서수 전체 |
| 순서형 | ot_X(W) | 같은 항목. **\|W\| ≤ \|X\| 인 정렬집합에서만** 정한다. ot_X(H(X)) 는 없다((7)) |
| 집합 키우기 | j_{X,Y} : H(X) → H(Y) | `nested-hartogs-sets`. \|X\| ≤ \|Y\| 일 때. **α 와 j_{X,Y}(α) 를 같은 글자로 쓴다**((7)). `free-module-on-a-finite-set` 의 j_{Y,X}, `infinite-ramsey-theorem` 의 j_X 와 다르다 |
| 다음 서수 | α + 1 | `successor-limit-and-supremum-of-ordinals`. α 가 H(X) 의 최대 원소이면 정하지 않는다. 합으로 읽어도 같다(`ordinal-addition` (4)) |
| 유한 서수, ω | n_X, ω, ω_X | `finite-ordinals-and-omega`. 혼동이 없으면 n_X 를 n 으로 쓴다. ω 는 \|ℕ\| ≤ \|X\| 일 때만 |
| 정렬집합의 다음 원소 | a⁺ | `normal-functions-on-well-ordered-sets`, 6단원의 w⁺. **다음 기수 κ⁺ 와 다르다** |
| 유한열 전체 | X^{<ω} | `self-pairing-set`. 통째로 한 기호이고 서수의 거듭제곱이 아니다. 빈 열을 포함한다 |
| 합, 곱, 거듭제곱 | α + β, α · β, α^β | 2단원. X 는 **짝지을 수 있는 집합**이어야 한다. α · β 는 **α 를 β 번** 이어 놓은 것(2 · ω = ω, ω · 2 = ω + ω). 0⁰ = 1. H(X) 의 원소에 붙은 지수는 늘 이 뜻이고 함수의 집합 A^B 와 다르다(2^ω = ω) |
| 유한한 받침의 함수 | FS(B, A), supp f, ⪯_fs | `ordinal-exponentiation`. B 가 **지수** 쪽(정의역), A 가 밑 쪽. 값이 다른 **가장 뒤** 자리에서 비교한다. supp f 는 f(b) ≠ min A 인 자리이고 치환·확률·다항식의 받침과 다르다 |
| 계수 함수 | dig_α, 𝒟(X) | `cantor-normal-form` (5). α 의 표준형의 지수 β 에서의 계수. `log-space-reduction`, `multihead-programs` 의 숫자 dig, dig_b 와 다르다 |
| 자연합 | α ♮ β, ♮_{i∈I} α_i | `natural-sum-of-ordinals`(`\mathbin{\natural}`). ⊕ 를 쓰지 않는다. `abelianization-adjunction` 의 아래첨자 h_♮ 와 다르다 |
| ε₀ | e_n, ε₀ | `epsilon-zero`. e₀ = 1, e_{n+1} = ω^{e_n}. 작은 양수 ε₀, `double-and-add` 의 이진 자리 ε_0 과 다르다 |
| 밑을 바꾸는 함수 | T_b, S_{b,d} | `hereditary-base-representation`. T_b 는 정수를 서수로(b 를 ω 로), S_{b,d} 는 정수를 정수로(b 를 d 로) 보낸다. **"밑 바꾸기"라 줄이지 않는다**(스칼라 확장, 로그의 말이다). 에르고딕 이론의 b배 사상 T_b 와 다르다 |
| 히드라 | T = (V, r, p), C(v), T[h; n], o_T, o(T) | `hydra-theorem`. p 는 부모 함수, C(v) 는 자식의 집합, T[h; n] 은 머리 h 를 자르고 n벌(n ≥ 0) 돋은 것 |
| 집합의 기수 | card_X(A) | `initial-ordinals`. **A 를 정렬할 수 있고 \|A\| ≤ \|X\| 일 때만** 정한다. \|A\| 는 이 사이트에서 대상이 아니다. 기수의 거듭제곱에는 기호가 없고 \|A^B\| 로 쓴다 |
| 다음 기수 | κ⁺ | `next-cardinal-after-a-well-orderable-set` (4). 무한이면 κ + 1 ≺ κ⁺ |
| 알레프 | Inf(X), D_X, ℵ_α | `aleph-numbers`. Inf(X) 는 X 의 무한 기수 전체, D_X 는 ℵ_α 가 H(X) 에 있는 번호 α 전체. **α ≠ 0 에서 \|A\| = ℵ_α 라 쓰지 않고 card_X(A) = ℵ_α 로 쓴다.** 앞 강의들의 "\|A\| = ℵ₀"는 가산 무한의 줄임 표기이다((3)) |
| 정준 순서 | ⪯_can, N(x, y) | `canonical-order-on-pairs`. 큰 쪽 성분을 먼저 비교한다. N 은 정수 쌍의 번호이고 `membership-by-binary-digits` 의 N(A) = Σ 2^a 와 다르다 |
| 공종도 | cf_X(W), cf(α), cf(W) | `cofinality`. cf(α) = cf_X(H(X)_{≺α}). 값은 X 를 키워도 같아 cf(W) 로 줄인다 |
| 쾨니그 정리의 두 집합 | Σ_A, Π_B | `konig-theorem-on-cardinals`. 겹치지 않게 모은 것과 고르는 함수 전체. 합·곱 기호가 아니다 |
| 닫힌 점, 고정점 | Cl(f), Fix(F) | `closure-points-and-fixed-points`. 류군 Cl_K, Cl_d, 치환의 Fix(σ) 와 다르다 |
| 대각 교집합 | Δ_{a∈W} C_a | `diagonal-intersection`. w ∈ C_a 를 **a ≺ w 에서만** 요구한다 |
| 공종도로 나눈 극한 원소 | E_μ | `stationary-set` (4). W 의 극한 원소 w 가운데 cf_X(W_{≺w}) = μ 인 것 |
| 울람 행렬 | U(k, a) | `ulam-matrix`. k 가 행, a 가 열. **e_b(a) = k 이고 a ≺ b 인 b** 의 집합 |
| 앞 원소 | pred_E(x) | `well-founded-relation`. 첨자 E 를 늘 붙인다. 첨자 없는 pred 는 앞 수 함수(`basic-primitive-recursive-functions`) |
| 정초 관계의 높이 | ρ, ρ_E | `height-function-of-a-well-founded-relation`. 값은 **H(𝒫(X)) 의 서수**이고 0 부터이다 |
| 소속 관계, 폰 노이만 서수 | ∈_a, ν_n | `von-neumann-ordinals`. ν_n 은 원소가 n개인 폰 노이만 서수이고 유한 서수 n_X 와 다른 것이다 |
| 누적 위계, 유한 단계 | v(a), V_n | `cumulative-hierarchy-in-a-transitive-set`(추이적 집합 M 안에서만), `finite-stages-of-the-cumulative-hierarchy`(V_0 = ∅). **n ↦ V_n 이라는 함수나 V_n 을 모두 모은 집합을 말하지 않는다** |
| 이진 소속 관계 | a ε b | `membership-by-binary-digits`. b 의 2^a 자리가 1. 작은 양수가 아니다 |
| 관계의 순서형 | S_R, Φ_X | `countable-ordinals-and-the-reals`. Φ_X : 𝒫(X × X) → H(X). S_R 이 R 로 정렬되지 않으면 값은 0 |
| 연속체 가설 | (CH), (CHω) | `continuum-hypothesis`. (CH): ℝ 의 비가산 부분집합은 ℝ 과 크기가 같다. (CHω): \|H(ℕ)\| = \|ℝ\|. **(CHω)이면 (CH)이고**, 역은 ℝ 을 정렬할 수 있을 때 말한다((1)–(3)) |
| 부분집합의 생성 | span_F[S] | `hamel-basis`. **대괄호는 부분집합**(무한해도 된다), 소괄호 span_F(v₁, …, v_n)은 유한 열 |
| 하멜 기저의 좌표함수 | ξ_b | 같은 항목 (3). 대수기하의 좌표함수(좌표환의 원소)와 다르므로 "b 의 좌표함수"라 한다 |

**항목 안에서만 쓰는 이름**: g_k·α_k(`goodstein-theorem`), R(`cofinality-by-cofinal-functions` (1). 델타계의 뿌리 R 과 다르다), s_n(`finite-stages-of-the-cumulative-hierarchy`), I_n·f_n(`membership-by-binary-digits` (4)), T = A 와 H(A) 의 꼬리표 붙인 합집합(`squares-and-well-orderability`). `aleph-numbers`·`regularity-of-the-next-cardinal`·`ulam-matrix` 의 V, K, W 는 항목마다 다른 집합이다(특히 `regularity-of-the-next-cardinal` 은 K = H(W), `ulam-matrix` 는 W = H(K)).

## 용어

- **1–3단원**: 서수, 순서형, 다음 서수, 극한 서수, 유한 서수, 가산 서수(H(ℕ) 의 원소), 정규함수 / 짝지을 수 있는 집합(\|ℕ\| ≤ \|X\| 이고 \|X × X\| ≤ \|X\|. 매칭의 짝짓기와 다르다), 서수의 몫·나머지(α = βκ + ρ, 나누는 β 가 **왼쪽**) / 칸토어 표준형(계수는 자연수, 0 은 빈 합), 자연합, 밑 b 에서의 첫 자리, 굿스타인 수열, 히드라·머리·깊이.
- **4–5단원**: 기수 = 초기 서수(**유한 서수도 기수이다**), 무한 기수, 다음 기수, 알레프, 정준 순서 / 공종 부분집합, 공종 함수(상이 공종. 순서를 지킬 필요가 없다), 공종도, **정칙 정렬집합·정칙 기수·특이 기수**(무한일 때만. "정칙"만 쓰지 않는다), **앞부분의 단사의 족**(`regularity-of-the-next-cardinal`: a 마다 H(W)_{≺a} 에서 W 로의 단사 하나를 주는 **함수**).
- **6단원**: 비유계, 닫혀 있다, 닫힌 비유계 집합, 극한점, 닫힌 점, 대각 교집합, 정상집합, 아래로 내려가는 함수, 델타계와 뿌리, 울람 행렬. 닫혀 있다·극한점은 정렬집합 W 의 말이다. 극한점은 W 의 극한 원소여야 하고 위상의 집적점, 궤도의 극한점과 다르다. 뿌리는 나무의 뿌리가 아니라 공통의 교집합이다.
- **7–8단원**: 정초 관계, E-앞 원소, E-닫힌 부분집합, 외연적, 추이적 집합(관계의 "추이적"과 다르므로 늘 "추이적 집합"이라고 다 쓴다), 누적 위계와 단계 / 시에르핀스키 분할(A, B 가 겹쳐도 된다), 하멜 기저, 완전집합(공집합이 아니고 고립점이 없는 닫힌집합), 베른슈타인 집합, 전체 측도(모든 부분집합에서 정해진 측도. "전체의 측도"와 다르다), 점에서 0 이다.

## 다른 강의와 겹치는 이름

- **쾨니그 정리**(`konig-theorem-on-cardinals`, 기수)와 매칭에 관한 **쾨니그의 정리**(`konig-matching-theorem`)는 다른 정리이다. 역학의 **쾨니히 정리**(`momentum-and-center-of-mass` (3), 운동에너지의 분해)도 다르다.
- **정상집합**(stationary set)은 정상분포·정상측도, 계산 가능성의 정지 집합과 관계없다.
- **높이**: 여기의 높이는 0 부터이고 서수이다. 미르스키의 정리의 높이(`mirsky-theorem`)는 1 부터이고 정수이다. 소 아이디얼, 유리점, 나무의 높이와도 다르다.
- **정칙**: 정칙함수, 정칙사상, 정칙 그래프, 정칙 소수와 다르다. **정규함수**는 정규부분군, 정규수, 정규분포와 관계없다.
- **완전집합**: 그래프에서 서로 인접한 꼭짓점의 집합을 이렇게 부르는 책이 있으나 램지 강의는 그 말을 쓰지 않는다.
- **시에르핀스키**: 삼각형·양탄자(프랙털 기하), 시에르핀스키 공간(`examples-of-representable-functors`)과 사람 이름만 같다.
- 위상미분 입문(`topological-derivative-intro.md`): 거기의 T_b(`disc-in-a-uniform-field`)는 벡터 b 에 대한 보정 함수이고 밑을 바꾸는 함수가 아니다.

## 번호로 인용하기 좋은 사실

- **1단원**: `order-type-in-a-hartogs-set` (1) 같다 ⇔ 순서동형 (2) 작다 ⇔ 짧다 (3) ot_X(H(X)_{≺α}) = α (4) 서수로 번호 매기기 (5) 부분집합 (7) 정해지는 범위. `nested-hartogs-sets` (1) j(ot_X(W)) = ot_Y(W) (2) 상은 시작 마디 (6) 다음·극한·상한을 지킨다. `successor-limit-and-supremum-of-ordinals` (2) 세 갈래 (3) 상한((iii) 최대 원소가 없으면 극한 서수) (4) X 가 무한이면 최대 원소가 없다 (5) 순서형에서 읽기. `finite-ordinals-and-omega` (1)–(3), (4)(i) 정렬할 수 있는 무한집합에는 ℕ 이 들어간다. `countable-ordinals` (1) H(ℕ) 은 비가산 (2) W 가 가산 ⇔ H(ℕ) 보다 짧다 (3) 특징 (5) 가장 짧은 비가산 정렬집합. `normal-functions-on-well-ordered-sets` (1) 판정 (2) 상한을 상한으로(**A ≠ ∅**) (3) 극한을 극한으로 (5) a ⪯ F(a) (6) v 를 넘기 직전. `supremum-of-represented-ordinals` (1) 대표가 주어지면 (2) 단사가 주어지면 (4) 자연수로 번호 붙은 경우. `no-longest-well-ordered-set` (1) W 는 H(W) 보다 짧다.
- **2단원**: `self-pairing-set` (1)–(3) 여러 벌과 유한열 (5) ℕ, 𝒫(ℕ), ℝ (6) 키우기 (7) \|X × X\| ≤ \|X\| 인 집합. `ordinal-addition` (2) 앞뒤로 나누기 (3) 합 앞의 서수 (5) 재귀식. `laws-of-ordinal-addition` (2)(3) 순서(왼쪽 자리는 ⪯ 만) (4) 왼쪽에서 빼기 (7) ω ⪯ α 이면 n + α = α. `ordinal-multiplication` (2) αη + ξ 꼴 (4) 재귀식 (5) **왼쪽** 분배법칙 (7) 순서 (9) 유한 서수와 ω. `ordinal-division` (1) 나눗셈 (5) ω 로 나누기. `ordinal-exponentiation` (1) FS 는 정렬집합 (4) 0 과 1 (5) 재귀식((ii)는 α ≠ 0) (8) 𝒲(X) 위의 함수로 만들기. `laws-of-ordinal-exponentiation` (1)(2) 지수법칙 (3) 2 ⪯ α 일 때의 순서 (5) 가장 큰 거듭제곱으로 나누기. 집합 키우기는 `ordinal-addition` (7), `ordinal-multiplication` (10), `ordinal-exponentiation` (7).
- **3단원**: `powers-of-omega` (1) 합에 닫힘 (2) 앞에서 사라짐 (3) 특징. `cantor-normal-form` (2) 있고 하나뿐 (3) 첫 항 (4) ω^γ 와의 비교. `comparison-of-cantor-normal-forms` (1) 비교 (2) 합 (3) 종류 (4) 곱. `natural-sum-of-ordinals` (2) 순서 (3) α + β ⪯ α ♮ β (5) 유한 개. `epsilon-zero` (2) 가장 작은 고정점 (3) 지수가 자기보다 작다 (4) 연산에 닫힘 (5) ε₀ 아래는 가산. `hereditary-base-representation` (1)(2) **b진 표현의 존재와 유일**(b ≥ 2 인 정수의 일반형이 여기에 있다) (4) T_b 는 순서를 지킨다 (5) T_d∘S_{b,d} = T_b. `goodstein-theorem` (2), `hydra-theorem` (2)(3).
- **4단원**: `initial-ordinals` (3) 크기의 비교 = 기수의 비교 (6) 무한 기수는 극한 서수 (8) 상한. `next-cardinal-after-a-well-orderable-set` (1) W 를 정렬할 수 있으면 \|W\| < \|H(W)\| (2) 사이에 크기가 없다(W 의 정렬은 가정하지 않는다) (6) \|ℕ\| 다음은 \|H(ℕ)\|. `aleph-numbers` (1) 번호 매기기 (4) ℵ_{α+1} = (ℵ_α)⁺ (5) 극한 번호 (7) ℵ₁ 과 모든 유한한 ℵ_n. `square-of-an-infinite-well-orderable-set` **(2) 정렬할 수 있는 무한집합은 \|W × W\| = \|W\|** (3) X 를 정렬하지 않아도 되는 꼴. `sums-and-finite-sequences-of-infinite-cardinals` (1) 합집합 (2) 곱집합 (4) 작은 것끼리 (5) 빼기 (6) 유한열 (7) 유한 부분집합. `sizes-of-function-sets-between-infinite-sets` (3) \|A^B\| = \|𝒫(B)\| (6) \|ℝ^ℕ\| = \|ℝ\|, \|ℝ^ℝ\| = \|𝒫(ℝ)\|. `unions-of-subsets-of-a-well-ordered-set` (1) 단사의 족 (2)(3) 순서형으로 누르기 (4) 크기만 알 때는 H(K) 까지 (5) 가산집합들.
- **5단원**: `cofinality` (3)–(6). `cofinality-by-cofinal-functions` (2) 크기로 누르기 (4) 공종도는 기수 (6) 작은 집합의 상은 유계 (7) 공종도 ω. `regular-and-singular-cardinals` (1) 정칙의 다른 말 (3) 성질 (4) ω 는 정칙 (6) 특이의 다른 말. `cofinality-of-aleph-limits` (1) 정규함수의 값 (2) cf(ℵ_λ) = cf(λ) (3) 합과 곱. `regularity-of-the-next-cardinal` (1) 족이 있으면 정칙 (2) 𝒫(W × W) 의 정렬이 족을 준다 (3)(ii) ℝ 을 정렬할 수 있으면 H(ℕ) 은 정칙 (4) 상계로 말하기. `konig-theorem-on-cardinals` (1) 전사가 없다 (3) \|Σ_A\| < \|Π_B\| (4) 거듭제곱. `cofinality-of-the-power-set` (1), (3) card_X(ℝ) ≠ ℵ_ω.
- **6단원**: `closed-unbounded-set` (1)(iii) 비유계 ⇔ \|D\| = \|W\| (2) 되풀이 (3) 극한점 판정 (5) 정규함수의 상. `intersections-of-closed-unbounded-sets` (1)(2). `closure-points-and-fixed-points` (1)(3). `diagonal-intersection` (1). `stationary-set` (1)–(3), (4) E_μ, (5) 닫힌 비유계가 아닌 정상집합. `fodor-lemma` (1) 족이 있으면 (2) **비유계인 역상 — 선택 가정 없음** (3) 정상집합인 역상. `delta-system-lemma` (1) W 로 번호 붙은 족 (3) 유한집합들의 집합. `ulam-matrix` (1)(2) 행과 열 (3) 일반 꼴 (4) 서로소인 정상집합 \|W\|개.
- **7단원**: `well-founded-relation` (1) 귀납 (2) 재귀 (3) 고리와 내림열이 없다(역은 말하지 않는다) (4) 얻는 법. `height-function-of-a-well-founded-relation` (2) 비교 (3) 빈틈이 없다 (5) 다른 정렬집합으로 재기. `extensional-well-founded-relation` (1) 동형사상은 많아야 하나 (3) 가장 큰 동형사상. `von-neumann-ordinals` (3) 비교 (4) 순서동형이면 같다 (5) 만드는 법 (6) ν_n (7) 모두를 모은 집합은 없다. `cumulative-hierarchy-in-a-transitive-set` (4) 단계와 높이 (5) 정초의 판정. `finite-stages-of-the-cumulative-hierarchy` (3) \|V_n\| (4)(5). `membership-by-binary-digits` (1) 전단사 (2) 성립하는 문장 (3) 무한의 문장 (4) V_n 과 동형.
- **8단원**: `squares-and-well-orderability` (1) \|A × H(A)\| 가 합에 들어가면 A 를 정렬할 수 있다 (3) 선택 공리와 동치(**받아들이지 않는다**). `countable-ordinals-and-the-reals` (2) ℝ 에서 H(ℕ) 으로의 전사 — 가정 없음 (3) 오른쪽 역 ⇔ 단사의 족 (4) ℝ 을 정렬할 수 있으면. `continuum-hypothesis` (1)–(4). `sierpinski-plane-decomposition` (3). `hamel-basis` (2) 유한 열로 판정 (3) 좌표 (4) 정렬이 주는 기저 (5) ℚ 위의 ℝ. `bernstein-set` (1) 완전집합은 \|P\| = \|ℝ\| — 가정 없음 (4) 존재. `no-total-measure-on-countable-ordinals` (1)(4).

## 인용할 때 조심할 것

- **"H(ℕ) 은 정칙이다", "\|H(ℕ)\| ≤ \|ℝ\|"를 가정 없이 쓰지 않는다.** 앞부분의 단사의 족이나 ℝ 의 정렬이 가정이다. 가산 서수의 열의 상한도 대표 p(n) ∈ 𝒲(ℕ) 이 함수로 주어졌을 때만 있다(`supremum-of-represented-ordinals` (4)).
- **6단원의 W 는 비가산인 정칙 정렬집합이라고 가정한 것**이고, 그런 W 가 있다고 말하지 않는다. H(ℕ) 에 쓰려면 정칙이라는 가정을 함께 적는다.
- "집합마다 피하는 닫힌 비유계 집합이 있다"에서 그런 집합의 족으로 바로 넘어가지 않는다(`stationary-set` (3), `fodor-lemma` (3)).
- 가산집합들의 합집합은 집합들이 **한 정렬집합의 부분집합**이어도 `unions-of-subsets-of-a-well-ordered-set` (5)의 꼴까지만 말한다. 열거가 함께 주어진 경우는 `countable-union-of-enumerated-sets`.
- 하멜 기저와 베른슈타인 집합의 존재는 "정렬할 수 있으면" 꼴이다. 유한차원의 기저는 `basis-over-a-field`(유한 열)이다.
- 다루지 않은 것: ℶ 수, ℵ 의 고정점, 모든 α 의 V_α, 굿스타인·히드라 정리와 연속체 가설의 독립성의 증명, 비가산 닫힌집합이 완전집합을 품는다는 것, 솔로베이의 분할.

## 책마다 다른 것

- **서수**: Open Logic 과 Stacks 는 폰 노이만 서수이고 치환 공리를 쓴다. mathlib 은 한 우주의 정렬 전체의 동치류이고 선택 공리를 자유롭게 쓴다.
- **거듭제곱**: Open Logic 의 finfun(α, β) 는 α 에서 β 로 가는 함수라 FS(B, A)(B 에서 A 로)와 적는 차례가 반대이다. 재귀식을 밑이 0 일 때도 쓰면 0^ω = 1 이 되지만 여기서는 0^ω = 0 이다.
