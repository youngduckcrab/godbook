# 대수기하 입문의 표기와 용어

모든 강의에 통하는 약속은 `docs/conventions.md`에 있다. 이 파일은 강의 `algebraic-varieties-intro` 가 쓰는 것이다. 표의 한 줄과 목록·문단 하나는 각각 한 줄로 두어 검색해서 찾게 했다.

## 강의 전체에서 지킨 것

- 항목은 57개이다. 분야는 `algebraic-geometry` 52개, `ring-theory` 3개(`homogeneous-ideal`, `minimal-primes-over-an-element-of-an-affine-domain`, `height-and-dimension-in-affine-domains`), `topology` 2개(`irreducible-topological-space`, `irreducible-components-of-a-space`).
- **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.** 사슬 조건 대신 "공집합이 아닌 집합족마다 극소(극대) 원소가 있다"를 쓴다.
- **바탕 체 k 는 대수적으로 닫힌 체이고 표수는 아무 것이다.** 아무 체에서 되는 진술은 아무 체로 썼고 진술마다 밝혔다(1·2단원의 여러 번호, 4단원의 사영공간·동차 아이디얼·사영 대수적 집합, 6단원의 환 항목 둘, 8단원의 그라스만 다양체의 처음 두 항목 일부와 `pluecker-relation-for-planes`). 인용하기 전에 진술의 첫 줄에서 체의 가정을 본다. 출처는 대개 복소수체 위에서 말한다.
- **표수를 가정한 곳**: 0 은 `birational-to-a-hypersurface` 와 `smooth-point-of-a-variety` (6)(ii). 2 가 아님은 `nonrational-cubic-curve` 와 `smooth-points-on-curves` (5). `discriminant-of-a-ternary-quadratic-form` (6), `cubic-surface-examples` (1)(2)에도 조건이 있다. 직선 스물일곱 개(`twenty-seven-lines`)에는 표수의 조건이 없다.
- **"다양체"에 기약을 넣지 않는다.** 준사영 다양체·사영 다양체·아핀 다양체는 기약이 아닐 수 있고, 필요하면 "기약인"을 붙인다. 유리사상과 유리함수체는 기약인 것에만 정했다.
- **공집합**: 기약이 아니다. 준사영 다양체이고 사영 대수적 집합이기는 하지만 좌표환, 𝒪(X), S(X), 차원, "매끄럽다"는 정하지 않는다. Cone(∅) = {0} 이다. 차원을 −∞ 나 −1 로 두지 않는다.
- **dim 은 다양체와 벡터공간에, kdim 은 환에만** 쓴다. 차원 부등식을 쓸 때는 교집합이나 섬유가 공집합이 아니라는 것을 먼저 말한다.
- **사영좌표는 X₁, …, X_{n+1} 이고 표준 좌표조각은 X_{n+1} ≠ 0 이다.** 출처는 X₀ 부터 번호를 매긴다. 𝔸ⁿ, V(I), √I 는 쓰지 않고 kⁿ, 𝐙(I), rad I 로 쓴다.
- 곡선·곡면은 **점의 집합**이다. 대수곡선 입문의 "곡선 F"는 다항식이므로 옮길 때 겹친 인수를 본다.
- 층·스킴의 말, "부풀리기"의 정의는 두지 않았다.

## 표기

| 뜻 | 표기 | 메모 |
|---|---|---|
| 자리스키 위상, 주열린집합 | 𝐙(T), Van(W), D(f) | `zariski-topology`. 𝐙 와 Van 은 앞 강의의 것이다. D(f) = {f ≠ 0} |
| 좌표환, 대수적 집합 안의 영점 | k[V], x_i, f\|_V, 𝐙_V, Van_V, D_V(h), 𝔪_p | `coordinate-ring-of-an-algebraic-set`. V ≠ ∅. k[V] 는 V 위의 다항함수의 환이고 P/Van(V) 와 동형이다 |
| 성분의 홀로 있는 부분 | X_i° | `irreducible-components-of-a-space` (4). 다른 성분에 들지 않는 점 전체 |
| 당김 | φ^* | `polynomial-map-between-algebraic-sets`(다항사상), `regular-map`(정칙사상). 방향이 뒤집힌다 |
| 주열린집합을 닫힌집합으로 | V_f ⊆ k^{n+1}, π | `principal-open-sets-and-reduced-algebras`. (v, t), t f(v) = 1. k[V]_f 는 분수환이다 |
| 곱, 대각선, 그래프 | V × W, X × Y, Δ_V, Δ_X, Γ_φ | `product-of-algebraic-sets`(아핀), `segre-embedding-and-products`(준사영). **곱위상이 아니다** |
| 유리함수체, 정의역 | k(V), J_φ, Dom φ, k(X), Dom f | `function-field-of-an-affine-variety`(아핀, 아무 체), `rational-maps-of-quasi-projective-varieties`(준사영). J_φ 는 분모 아이디얼 |
| 유리사상 | φ : V ⇢ W | `rational-maps-of-affine-varieties`, `rational-maps-of-quasi-projective-varieties`. 어디에서나 정의된 사상이 아니다 |
| 정칙함수의 환, 국소환 | 𝒪_V(U), 𝒪_{V,p}; 𝒪(X), 𝒪_{X,p}, 𝔪_{X,p} | 앞의 둘은 `regular-functions-on-open-subsets`(기약인 아핀, k(V) 의 부분환), 뒤의 셋은 `regular-functions-on-quasi-projective-varieties`(X 위의 함수, 싹). 그 (6)이 잇는다 |
| 사영공간 | ℙⁿ(k), [v], U_i, u_i, ℙ(W), H_u | `projective-space-over-a-field`. U_i 는 좌표조각 v_i ≠ 0, ℙ(W) 는 부분공간 W 가 주는 사영 부분공간(차원 dim_k W − 1), H_u 는 초평면. kⁿ 의 부분집합은 u_{n+1} 로 ℙⁿ 의 부분집합으로 본다 |
| 동차 조각 | S = k[X₁, …, X_{n+1}], S_d, S_+, A_d | `homogeneous-ideal`. S_d 는 0 과 d차 동차다항식 전체, S_+ 는 상수항이 0 인 것 전체 |
| 사영 영점집합 | 𝐙_ℙ(T), Van_ℙ(X), F_i^♭ | `projective-algebraic-set`. F_i^♭ 는 X_i 자리에 1 을 넣은 것 |
| 동차화, 사영 폐포 | f^h, V̄ | `projective-closure` |
| 원뿔, 동차 좌표환 | Cone(X) ⊆ k^{n+1}, S(X), S(X)_d | `homogeneous-coordinate-ring`. **S(X) 의 원소는 X 위의 함수가 아니다** |
| 준사영 다양체의 주열린집합 | D_X(h) | `agreement-of-regular-maps`. h ∈ 𝒪(X) 가 0 이 아닌 점. 대수적 집합이면 D_V(h) 와 같다 |
| 세그레 사상 | σ, z_{ij}, L_p, M_q | `segre-embedding-and-products`. N = (n+1)(m+1) − 1, z_{ij} 는 사전식 순서 |
| 베로네세 사상 | Λ_d, 𝐮_j, ν_d, 𝒱_d, ℓ_F | `veronese-embedding`. ℓ_F 는 d차 동차다항식 F 를 옮긴 일차식 |
| 차원 | dim X, dim_p X | `dimension-of-a-variety`, 점에서의 차원은 `smooth-point-of-a-variety` |
| 야코비 행렬 | J, J(a) | `jacobian-and-algebraic-independence`. 형식적 편도함수의 행렬 |
| 접공간 | d_p f(v), T_pV ⊆ kⁿ, T_pX, d_pφ, φ_p^♯ | `tangent-space-of-a-variety`. T_pV 는 원점을 지나는 부분공간이다(p 만큼 옮기지 않는다). T_pX 는 𝔪/𝔪² 의 쌍대 |
| 접초평면 | ∂F(v), H_{∂F(p)} | `smooth-projective-hypersurface`. ∂F(v) 는 편도함수의 값의 열 |
| 그라스만 다양체 | Gr(r, n), p_I(M), 𝐩(L), 𝒫_r, z_σ, Gr_I, L° | `grassmannian-and-pluecker-embedding`. 1 ≤ r ≤ n. 기저 행렬 M 은 기저를 **행**으로 놓는다. L° 는 L 의 소멸공간((9)) |
| 그라스만 다양체의 방정식 | A_I(z), B_I(x), λ_I | `grassmannian-is-a-projective-variety` |
| 직선의 플뤼커 관계식 | z_{ij}, Π_{ijhl}, q, β | `pluecker-relation-for-planes`. q 는 k⁶ 위의 이차형식 |
| 곡면과 직선의 짝 | 𝓘_d, 𝓕_d, N | `surfaces-containing-a-line`. N = C(d+3, 3) − 1. 𝓕_d 는 직선을 품는 곡면의 점 전체 |
| 이차형식의 판별식 | Δ(q), H_q, q∘M | `discriminant-of-a-ternary-quadratic-form`. 가환환 위에서 4ACG + BDE − AE² − B²G − CD² |
| 삼차곡면 | X_F, 𝕋_p, F_b, Δ_F | `lines-meeting-a-line-on-a-cubic-surface`. 𝕋_p 는 접평면, Δ_F 는 5차 동차다항식 |

## 용어 (단원별)

- **1단원**: **자리스키 위상**, **주열린집합**(`zariski-topology`), **기약**·**기약 부분집합**(`irreducible-topological-space`), **기약 성분**·**닫힌집합의 극소 조건**(`irreducible-components-of-a-space`. "뇌터 공간"이라 하지 않는다), **좌표환**(`coordinate-ring-of-an-algebraic-set`), **비틀린 삼차곡선**·**뾰족점 삼차곡선** Y² − X³(`affine-algebraic-set-examples`).
- **2단원**: **다항사상**·**당김**·**동형사상**(`polynomial-map-between-algebraic-sets`), **상이 조밀하다**·**닫힌 매장**(`dominant-maps-and-closed-embeddings`), **유한**한 다항사상(`finite-polynomial-map`. 섬유가 유한하다는 것보다 강하다).
- **3단원**: **유리함수체**·**정의역**(`function-field-of-an-affine-variety`), **정칙함수**(`regular-functions-on-open-subsets`), **유리사상**·**쌍유리 동치**·**쌍유리 사상**·**유리 다양체**(`rational-maps-of-affine-varieties`), **크레모나 변환**(`rational-variety-examples` (5), 사영평면의 것은 `regular-map-examples` (4)).
- **4단원**: **사영공간**·**좌표조각**·**사영 부분공간**·**초평면**·**사영변환**(`projective-space-over-a-field`), **동차 아이디얼**(`homogeneous-ideal`), **사영 대수적 집합**(`projective-algebraic-set`), **사영 폐포**(`projective-closure`), **원뿔**·**동차 좌표환**(`homogeneous-coordinate-ring`), **사영 초곡면**·**원뿔곡선** XZ − Y²(`projective-algebraic-set-examples`).
- **5단원**: **준사영 다양체**(`regular-functions-on-quasi-projective-varieties`), **정칙사상**·**아핀 다양체**(`regular-map`. kⁿ 의 닫힌집합과 동형인 준사영 다양체), **쌍동차다항식**(`segre-embedding-and-products`), **유리정규곡선**(`veronese-embedding` (5)), **사영 다양체**(`images-of-projective-varieties-are-closed`).
- **6단원**: **차원**(`dimension-of-a-variety`), **유한한 정칙사상**(`dimension-of-products-and-finite-maps`. 공집합이 아닌 아핀 다양체 사이에서만), **올**(`dimension-of-fibres`. 섬유 φ⁻¹(y) 와 같은 말).
- **7단원**: **접공간**·**여접공간**·점에서의 **미분**(`tangent-space-of-a-variety`), **매끄러운 점**·**특이점**·**매끄럽다**(`smooth-point-of-a-variety`), **매끄러운 동차다항식**·**접초평면**(`smooth-projective-hypersurface`).
- **8단원**: **플뤼커 좌표**(`grassmannian-and-pluecker-embedding`), **플뤼커 관계식**(`pluecker-relation-for-planes`. Gr(2, 4) 의 이차곡면은 클라인 이차곡면이라고도 한다), **"X_F 의 직선"**(`lines-meeting-a-line-on-a-cubic-surface`), **세 직선 평면**(`twenty-seven-lines`).

## 다른 강의와 겹치는 이름과 기호

- **다양체**: 이 강의의 것은 kⁿ 이나 ℙⁿ 안의 점집합이고 매끄러운 다양체(`smooth-manifold-in-rn`, `abstract-smooth-manifold`)가 아니다. 동역학계 입문의 안정 다양체와도 관계없다. **매끄럽다**는 무한 번 미분가능하다는 말이 아니라 dim T_pX = dim_p X 라는 말이다.
- **대수곡선 입문**(`plane-algebraic-curves.md`): 그 강의의 **특이점**·**단순점**·접선은 다항식의 것이다. 겹친 인수가 없으면 `smooth-projective-hypersurface` (4)가 두 말을 잇는다. 그 강의가 "이차곡선"이라 하는 것의 하나가 원뿔곡선이다. 𝐙_ℙ, f^h, S_d, F∘M 은 변수의 개수를 늘린 같은 뜻이다. `projective-plane-over-a-field` 는 n = 2 인 경우이다.
- **야코비 행렬**: 다변수 해석학의 [Df(p)](`jacobian-matrix`)는 미분가능한 함수의 것이고, 여기의 J(a) 는 아무 체 위의 형식적 편도함수의 것이다. 실계수 다항식이면 같다. 기호 J 는 분모 아이디얼 J_φ, 조르당 블록 J_p(λ) 와도 겹친다.
- **접공간·접평면**: 곡면의 미분기하의 접평면 T_p𝐱(`tangent-plane-of-parametrized-surface`)는 매개변수에 붙은 실벡터공간이다. 여기의 T_pX 는 점에 붙고, 삼차곡면의 𝕋_p 는 ℙ³ 안의 평면이다. 모듈러 형식의 헤케 작용소 𝐓_p 와 다르다.
- **∂F(v)** 는 편도함수의 값의 열이다. 볼록최적화의 부분기울기의 집합 ∂f(p)(`subgradient`), 집합의 경계 ∂A, 사슬의 경계 ∂_p 와 다르다.
- **원뿔 Cone(X)** 는 직선들의 합집합이라 음의 배수도 든다. 단체 복합체의 뿔 Cone_w(K)(`simplicial-complex-examples`), 볼록 뿔 cone(w₁, …, w_p)(`finitely-generated-convex-cone`), 범주론의 뿔 Cn(A, D) 와 다르다.
- **정칙**: 여기서는 "점마다 분모가 0 이 아닌 분수로 적힌다"이다. 복소해석의 정칙함수(복소 미분가능), 정칙 매개 곡면·정칙 곡선(미분이 0 이 아니거나 단사), 정칙 연쇄, 정칙 표현, 정칙 소수와 다르다. 두 정칙함수가 한 글에 나오면 "준사영 다양체의 정칙함수"라 한다.
- **섬유·올**: 한 점의 역상이라는 뜻은 조합론·피복 공간과 같다. 여기서는 섬유도 닫힌집합이고 차원이 있다.
- **당김 φ^***: 미분형식의 당김, 범주론의 당김(pullback)과 다르다. 함수에 φ 를 합성한 것이라는 점은 0-형식의 당김과 같다.
- **유리함수**: 다항식의 분수체의 원소(여러 변수의 유리함수체)와 k(kⁿ) 은 `function-field-of-an-affine-variety` (6)으로 같다. 형식 언어의 유리함수·유리 언어와 관계없다.
- **매장·성분·조밀**: 닫힌 매장은 모형론의 매장, 수체의 매장과 다르다. 기약 성분은 표현의 기약성분, 근계의 기약 성분과 다르다. 기약다항식과는 `irreducible-algebraic-sets` (6)으로 이어진다.
- **판별식**: Δ(q)·Δ_F 는 이차형식의 것이고, 다항식의 판별식(`discriminant-of-a-polynomial`), 이차체의 판별식과 다르다. H_q 는 행렬이고 H_u 는 초평면이다.
- **D(f), 𝓘_d, S_d, σ, 𝒪, Gr**: D(f) 는 격자와 수의 기하의 판별식 D(f) = 4ac − b² 와, 𝓘_d 는 이차 수체의 𝓘_d 와, S_d 는 대칭군과, σ 는 치환과, 𝒪(X) 는 정수환 𝒪_K·궤도 𝒪(x) 와, Gr(r, n) 은 작용소의 그래프 Gr(T)(힐베르트 공간)와 글자만 같다.
- **세그레 사상**(`segre-embedding-and-products`)은 오벌에 관한 세그레의 정리(`segre-theorem`)와 관계없다. **사영공간**: 블록 설계의 PG(d, q)(`designs-of-projective-spaces`)와는 `projective-space-over-a-field` (2)가 잇는다. **좌표조각**은 미분다양체의 좌표근방이 아니다.
- **좌표함수**: 하멜 기저의 좌표함수 ξ_b(`hamel-basis`, `set-theory-2.md`)는 벡터의 b 의 계수를 읽는 함수이고 좌표환의 원소가 아니다.
- 군 코호몰로지 입문(`group-cohomology-intro.md`)과 겹치는 것: **사영 표현**·**사영 동치**(`projective-representation`)는 군의 표현에 관한 말이고 사영공간의 사영변환이나 사영다양체의 동형과 다르다.
- 미분위상 입문(`differential-topology-intro.md`)과 겹치는 것: 그 강의의 **다양체**는 ℝᴺ 안의 매끄러운 다양체(`smooth-manifold-in-rn`)이고, **매끄럽다**는 무한 번 미분가능하다는 뜻이다. 접공간 T_pM(`tangent-space-of-a-manifold`)은 곡선의 속도의 집합, 미분 d_pf 는 그 위의 사상이다. **매장**(`immersions-and-embeddings`)과 닫힌 매장, 지표합 I(M) 과 아이디얼 I 도 다르다.
- 미분체와 초등함수로 적분하기(`differential-fields-and-elementary-integration.md`)와 겹치는 것: **자리스키 닫힌 부분집합·자리스키 폐포**(`coordinate-ring-of-invertible-matrices`)는 kⁿ 이 아니라 GL_n(k) 안에서 잡고 𝐙_GL(S)로 쓴다. 그 좌표환 k[X, D⁻¹] 의 X 는 부정원의 행렬이고 다양체가 아니다. **유리함수체** K(t)(`derivations-on-a-rational-function-field`)는 다양체의 k(V)와 별칭이 겹친다.
- 매끄러운 다양체(`smooth-manifolds.md`)와 겹치는 것: 그 강의의 **다양체**는 하우스도르프이고 번호를 붙인 차트로 덮이는 매끄러운 다양체이며, 차트를 이어 붙여 만드는 것(`manifold-from-charts`)도 매끄러운 것이다. 층이나 정칙함수와 관계없다.
- 열대기하 입문(`tropical-geometry-intro.md`)의 열대 초곡면·열대 플뤼커 벡터는 다양체가 아니라 조각마다 일차인 집합과 실수의 표이다. 거기의 V(F) 와 이 강의의 V 를 구별한다.

## 증명되어 번호로 인용하는 것

대수기하 입문 1단원(아핀 대수적 집합)에서 증명되어 번호로 인용하는 것: `zariski-topology`의 (1)–(7) ((2) 폐포는 𝐙(Van W) (3) 주열린집합은 기저 (4) 모든 부분집합이 콤팩트 (6) 하우스도르프가 아니다, 유한체이면 이산 (7) 다항식은 연속), `irreducible-topological-space`의 (1)–(7) ((3) 폐포 (4) 열린집합 (5) 연속상 (6) 이어 붙이기), `irreducible-components-of-a-space`의 (1)–(7) ((2) 분해의 유일성 (3) 성분의 판정 (5) 열린집합의 성분), `irreducible-algebraic-sets`의 (1)–(7) ((2) 근기 아이디얼과의 대응 (3) **기약 ⇔ 소 아이디얼** (4) 점과 극대 아이디얼 (5) 성분과 극소 소 아이디얼 (6) 다항식 하나 (7) kⁿ), `coordinate-ring-of-an-algebraic-set`의 (1)–(7) ((2)(ii) 정역 ⇔ 기약 (iii) 유한차원 ⇔ 유한집합 (5)–(7) 닫힌 체에서의 대응·영점정리·가역원).

대수기하 입문 2단원(다항사상)에서 증명되어 번호로 인용하는 것: `polynomial-map-between-algebraic-sets`의 (1)–(6) (**(2) 사상과 대수 준동형의 전단사**, (4) 동형 ⇔ φ^* 가 전단사 (5) 점과 극대 아이디얼), `principal-open-sets-and-reduced-algebras`의 (1)–(5) ((1) 좌표환이 되는 대수 (2) k[V]_f ≅ k[V_f] (3) 위상동형), `dominant-maps-and-closed-embeddings`의 (1)–(5) ((2) 조밀 ⇔ φ^* 단사 (4) 닫힌 매장 ⇔ φ^* 전사), `finite-polynomial-map`의 (1)–(5) ((3) 닫힌 사상 (4) 상이 조밀하면 전사 (5) 뇌터 정규화의 기하), `product-of-algebraic-sets`의 (1)–(7) (**(3) 기약인 것의 곱은 기약**, (5) 곱위상과의 비교 (6) 대각선).

대수기하 입문 3단원(유리함수와 유리사상)에서 증명되어 번호로 인용하는 것: `function-field-of-an-affine-variety`의 (1)–(6) ((3) 열린집합의 값이 정한다), `regular-functions-on-open-subsets`의 (1)–(6) (**(1) 어디에서나 정칙이면 다항함수**, (2) 𝒪_V(D_V(f)) = k[V]_f (3) 국소환 (4) kⁿ − {0}), `rational-maps-of-affine-varieties`의 (1)–(5) ((2) 체의 준동형 (4) 쌍유리 동치의 세 조건 (5) 유리 다양체), `birational-to-a-hypersurface`의 (1)–(3), `rational-variety-examples`의 (1)–(5) ((3) 이차곡선과 특이 삼차곡선), `nonrational-cubic-curve`의 (1)–(6) ((4) k^d 에서 오는 유리사상은 상수 (5) 유리 다양체가 아니다).

대수기하 입문 4단원(사영다양체)에서 증명되어 번호로 인용하는 것: `projective-space-over-a-field`의 (1)–(6) ((3) 좌표조각 (4)(iii) 사영 부분공간의 교집합 (iv) 두 점을 지나는 직선 (5) 사영변환 (6) 점의 개수), `homogeneous-ideal`의 (1)–(7) ((1) dim S_d (2) 생성원 판정 (4) 소 아이디얼), `projective-algebraic-set`의 (1)–(9) ((3) 소멸 아이디얼 (4) 좌표조각은 위상동형 (5) 닫힘은 조각마다 (7) ℙⁿ 은 기약), `projective-closure`의 (1)–(5) ((2) 폐포의 소멸 아이디얼 (5) 생성원의 동차화로는 모자란다), `projective-nullstellensatz`의 (1)–(4) ((1) 공통 영점이 없을 조건 (2) 영점정리 (3) 대응), `homogeneous-coordinate-ring`의 (1)–(5) ((1) 원뿔 (3) 기약), `projective-algebraic-set-examples`의 (1)–(5).

대수기하 입문 5단원(정칙사상)에서 증명되어 번호로 인용하는 것: `regular-functions-on-quasi-projective-varieties`의 (1)–(7) ((3) 국소성 (5) 아핀에서는 좌표환 (7) 국소환), `regular-map`의 (1)–(6) ((2) kⁿ 으로 가는 사상 (3) ℙⁿ 으로 가는 사상 (5) 아핀 다양체), `agreement-of-regular-maps`의 (1)–(4) (**(1) 두 정칙사상이 같은 점은 닫힌집합**, (2) 아핀 열린집합은 기저 (4) kⁿ − {0}(n ≥ 2)은 아핀이 아니다), `segre-embedding-and-products`의 (1)–(8) ((3) 사영과 짝 (5) 기약 (6) 대각선·그래프 (7) ℙ¹ × ℙ¹), `veronese-embedding`의 (1)–(5) ((3) 초곡면을 초평면으로 (4) 초곡면의 여집합은 아핀), `images-of-projective-varieties-are-closed`의 (1)–(5) (**(1) X 가 사영이면 X × Y → Y 는 닫힌 사상**, (2) 상은 닫힌집합 (3) 정칙함수와 상수 (4) 사영이면서 아핀 (5) 소거), `rational-maps-of-quasi-projective-varieties`의 (1)–(6) ((2) 가장 큰 정의역 (5) 쌍유리 동치), `regular-map-examples`의 (1)–(6).

대수기하 입문 6단원(차원)에서 증명되어 번호로 인용하는 것: `minimal-primes-over-an-element-of-an-affine-domain`의 (1)–(3) (**(2) f 위의 극소 소 아이디얼 P 는 kdim A/P = d − 1**), `height-and-dimension-in-affine-domains`의 (1)–(4) (**(1) ht P + kdim A/P = kdim A**, (2) 극대 아이디얼의 높이 (3) 사슬의 길이 (4) 정역이 아닐 때), `dimension-of-a-variety`의 (1)–(7) ((1) 좌표환의 크룰 차원 (2) 열린집합과 폐포 (4) 부분집합 (5) 쌍유리 불변 (6) 점을 지나는 사슬), `dimension-of-products-and-finite-maps`의 (1)–(5) ((3) 상의 차원 (4) 곱 (5) 원뿔), `hypersurface-sections`의 (1)–(5) (**(1) 식 하나는 차원을 꼭 1 줄인다**, (2) 식 r개 (4) kᵐ 안의 교집합), `intersections-in-projective-space`의 (1)–(4) (**(1) dim X + dim Y ≥ n 이면 만난다**, (2) 동차방정식의 해), `image-of-a-dominant-map-contains-an-open-set`의 (1)–(3), `dimension-of-fibres`의 (1)–(5) ((1) 모든 올의 아래 한계 (2) 열린집합 위의 등호 (3) 차원의 비교).

대수기하 입문 7단원(접공간과 매끄러운 점)에서 증명되어 번호로 인용하는 것: `jacobian-and-algebraic-independence`의 (1)–(4) ((1) 독립의 충분조건. 역은 일반 표수에서 쓰지 않는다. (4) 한계), `tangent-space-of-a-variety`의 (1)–(6) ((2) 국소환으로 본 접공간 (4) 미분 (6) 곱), `smooth-point-of-a-variety`의 (1)–(6) ((1) dim T_pX ≥ dim_p X (2) 야코비 판정 (5) 매끄러운 점은 열린집합 (6)(i) 초곡면 (ii) 표수 0), `smooth-projective-hypersurface`의 (1)–(6) ((1) 판정 (3) 접초평면 (4) 평면곡선 (5) 좌표변환 (6) 페르마 꼴), `smooth-points-on-curves`의 (1)–(6) (**(1) 매끄러운 점 ⇔ 국소환이 이산 값매김환**, (2) 유리사상의 확장 (3) 쌍유리이면 동형 (4) 상수가 아니면 전사), `tangent-space-examples`의 (1)–(6).

대수기하 입문 8단원(그라스만 다양체와 삼차곡면의 직선)에서 증명되어 번호로 인용하는 것: `grassmannian-and-pluecker-embedding`의 (1)–(9) ((3) 좌표조각 (4) 단사 (5) 벡터가 들 조건 (7) 외거듭제곱 (9)(ii) 유한체의 개수), `grassmannian-is-a-projective-variety`의 (1)–(6) ((1) 방정식 (2) 조각은 k^{r(n−r)} (4) 기약, 차원, 매끄러움 (6) 점과 부분공간의 짝), `pluecker-relation-for-planes`의 (1)–(4) ((2) Gr(2, 4) (3) 두 직선이 만날 조건 (4) 네 직선과 만나는 직선), `surfaces-containing-a-line`의 (1)–(4), `every-cubic-surface-contains-a-line`의 (1)·(2), `discriminant-of-a-ternary-quadratic-form`의 (1)–(6) ((2) 좌표변환 (5) 닫힌 체에서의 판정), `lines-meeting-a-line-on-a-cubic-surface`의 (1)–(5) ((2) 한 점을 지나는 직선은 셋 이하 (3) 다섯 평면), `twenty-seven-lines`의 (1)–(5) (**(1) 27개**, (2) 만나는 것 10개, 만나지 않는 것 16개 (3) 세 직선 평면 45개), `smooth-cubic-surfaces-are-rational`의 (1)–(3), `cubic-surface-examples`의 (1)–(4).

## 다루지 않은 것과 조심할 것

- 강의에 없는 것(강의 소개의 끝 문단): 층과 스킴, 조각을 이어 붙여 만드는 추상 대수다양체, 인자와 선다발, 미분형식과 종수, 특이점의 해소, 정칙 국소환이 정역이라는 것, 표수가 소수인 체 위의 일반적인 다양체에 매끄러운 점이 있다는 것, 사영 다양체의 차수와 힐베르트 다항식, 여섯 점의 부풀리기로 본 삼차곡면, 슈베르트 계산.
- **전단사인 정칙사상, 위상동형인 정칙사상도 동형사상이 아닐 수 있다**(`polynomial-map-examples` (1)(2)). 상이 닫힌집합이 아닐 수도 있다(그 (3)(4)).
- `regular-functions-on-open-subsets` (5)는 정의역 전체에서 한 분수로 적을 수 없다고 주장하지 않는다. 그렇다고 인용하지 않는다.
- S(X) 와 원뿔은 X 의 동형류로 정해지지 않는다(`homogeneous-coordinate-ring` (5)). 𝒪(X) 와 바꿔 쓰지 않는다.
- `images-of-projective-varieties-are-closed` (3)에서 정칙함수가 상수인 것은 X 가 기약일 때이다. 기약이 아니면 값이 유한 개라는 것만 쓴다.
- `dimension-of-fibres` 의 등호는 열린집합 위에서만이다. 올의 차원은 뛸 수 있다(그 (5)).
- 겹친 인수가 있는 다항식은 점집합과 어긋난다. 접초평면과 야코비 판정에는 소멸 아이디얼의 생성원이나 겹친 인수가 없는 식을 쓴다.
