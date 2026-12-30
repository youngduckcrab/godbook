# 군론 3: 반직곱과 정규열 (`group-theory-3`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`.

## 강의 전체에서 지킨 것

- 8단원 59개 항목. 분야는 group-theory 58개, linear-algebra 1개(`order-of-general-linear-group-over-a-finite-field`)이다. **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.** 대표계는 유한한 몫 위에서만 잡고(`schreier-transversal` (1)), 표시의 낱말 w_{t,s} 는 자료로 주어진 것으로 두며, 극대·극소인 부분군의 존재는 유한군에서 원소의 개수로 얻고, 조성열의 짝짓기는 번호를 다시 매기지 않고 전단사로 말한다. "선택 없이는 안 된다"고 쓰지 않는다.
- **정리마다 유한군인지 아무 군인지를 진술에 적었다.** 무한군에서도 되는 것: 자기동형군과 특성부분군의 기초, N/C 정리, 반직곱·갈라짐·홀로모프, 자센하우스 보조정리, 슈라이어 세분 정리, 조성열이 있는 군의 조르당–횔더 정리, 중심열과 멱영군의 기초, 멱영군의 정규화 부분군, 이와사와 판정법, |F| ≥ 4 인 모든 체 F 위의 PSL₂(F) 의 단순성. 유한군에서만: 프라티니 부분군의 비생성원 특징짓기, 피팅 부분군, 기저 정리, 7단원 전체, 번사이드 보조정리.
- **몫과 정규부분군은 낱말로 쓴다.** ◁, ⊴, char 를 쓰지 않는다. 자명하지 않은 부분군, 진부분군도 낱말이다.
- **소수의 집합 π 를 쓰지 않는다.** 홀 부분군은 "|G| = ab, gcd(a, b) = 1 일 때 원소가 a개인 부분군" 꼴로만 말한다. 항목 안의 π 는 표준 준동형 G → G/N 이다.
- 분류 정리는 "적은 군들이 둘씩 동형이 아니다"와 "그 위수의 군은 이 가운데 하나와 동형이다"를 서로 다른 번호로 진술했다.
- 형식 증명을 출처로 든 항목은 코드를 옮기지 않고 진술과 증명의 길만 견주었다.
- 싣지 않은 것: 원소가 16개나 24개인 군의 분류(표가 다루지 않는다고만 적는다), 원소의 개수가 홀수인 군은 가해군이라는 정리(파이트–톰슨. 출처의 말로만), 화환곱, n ≥ 3 인 PSL_n, 원소가 168개인 단순군이 하나뿐이라는 것, 원소가 9개인 체의 PSL₂ 와 A₆ 의 동형, 여부분군의 켤레성의 무조건 꼴(N 이나 G/N 이 가해군일 때만 있다), 무한군의 피팅 정리와 홀 부분군, 초가해군. 군의 확대를 코호몰로지로 분류하는 것(핵이 아벨군일 때), 이행 준동형, 번사이드의 정규 p-여부분군 정리는 이제 강의 군 코호몰로지 입문(`group-cohomology-intro.md`)에 있다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 군의 자기동형군 | $\operatorname{Aut}(G)$ | `automorphism-group-of-a-group`. S_G 의 부분군. **다항식환과 체의 Aut(E)·Aut(E/F) 와 두 뜻**: 괄호 안이 체이면 환 자기동형이고 군이면 군의 자기동형이다. 체의 덧셈군의 것은 $\operatorname{Aut}((E, +))$ 로 적는다. 복소해석 3 의 Bih(G) 와도 다르다. 괄호 안이 리 대수이면 리 대수의 자기동형군이다(리 대수와 근계 `automorphisms-from-nilpotent-elements`) |
| 내부자기동형 | $c_g$, $\operatorname{Inn}(G)$ | 같은 항목. c_g(x) = gxg⁻¹. Inn(G) ≅ G/Z(G)((2)). 몫 Aut(G)/Inn(G) 에는 기호를 두지 않는다 |
| 부분군의 중심화 부분군 | $C_G(H)$ | `centralizer-of-a-subgroup`. H 의 모든 원소와 교환되는 원소 전체. 군의 작용 강의의 원소의 C_G(a) 와는 C_G(⟨a⟩) = C_G(a)((1)). N_G(H) 는 앞 강의의 정규화 부분군 |
| H 에 들어 있는 가장 큰 정규부분군 | (말로 쓴다) | `core-of-a-subgroup`. 책의 core 에 **기호를 두지 않는다.** 증명 안의 K 는 그 항목의 이름이다. 자유군 강의의 Core(w)(순환으로 줄인 낱말)와 다르다 |
| 반직곱 | $N \rtimes_\alpha H$ | `semidirect-product`. **정규부분군이 왼쪽**, α : H → Aut(N) 은 준동형이고 생략하지 않는다. (n, h)(n′, h′) = (n·α(h)(n′), hh′). ⋉ 를 쓰지 않는다 |
| 반직곱의 세 준동형 | $\iota_1$, $\iota_2$, $p_2$ | 같은 항목. n ↦ (n, e), h ↦ (e, h), (n, h) ↦ h. p₁ 은 일반으로 준동형이 아니므로 두지 않는다 |
| 순환군의 반직곱 | $\mathbb{Z}_n \rtimes_r \mathbb{Z}_m$ | `semidirect-product-examples` (1). r 은 정수이고 **r^m ≡ 1 (mod n) 이 쓸 조건**. [k] 가 [x] 를 [r^k x] 로 보낸다. 아래첨자가 수이면 이 뜻, 준동형이면 일반 반직곱이다 |
| 뒤집기로 만든 반직곱 | $B \rtimes_{-1} \mathbb{Z}_2$ | `groups-of-order-2p-squared` (2). B 는 아벨군, [1] 이 역원 함수로 작용한다. B = ℤ_n 이면 위의 r = −1 과 같다. `semidirect-product-examples` (5)의 ℤ₃ ⋊_{−1} ℤ₄ 는 이 꼴이 아니라 위의 꼴이다 |
| 홀로모프 | $\operatorname{Hol}(G)$ | `holomorph-of-a-group`. G ⋊ Aut(G), Aut(G) 의 작용은 항등 준동형. 정칙함수(holomorphic)와 상관없다 |
| D_n 의 자기동형 | $\omega_{K,P}$ | 같은 항목 (5). 1 의 거듭제곱근 ω_n 과 다르다 |
| 3 × 3 단위 위삼각행렬 | $u(a, b, c)$, $\operatorname{UT}_3(F)$ | **정의는 `groups-of-order-p-cubed` (1)에 있다.** 아무 체 F. a 는 (1, 2), b 는 (2, 3), **c 는 (1, 3)** 자리. F = ℝ 이면 행렬군 강의의 하이젠베르크 군과 같은 군이다(`nilpotent-group-examples` (3)) |
| 되풀이를 뺀 부분정규열 | $\mathbf{K}^{\flat}$ | `equivalent-subnormal-series` (5) |
| 상승 중심열 | $\operatorname{Zu}_k(G)$ | `upper-central-series`. **0부터**: Zu₀(G) = {e}, Zu₁(G) = Z(G). 책의 Z_k 는 ℤ_k 와 섞여 쓰지 않는다 |
| 하강 중심열 | $\operatorname{Lc}_k(G)$ | `lower-central-series`. **0부터**: Lc₀(G) = G, Lc₁(G) = ⟨Comm(G)⟩. 1 부터 세는 책의 γ_{k+1}(G) 이다. γ 는 곡선·경로의 글자라 쓰지 않는다. 리 대수의 내림 중심열 L^{[k]}(리 대수와 근계 `nilpotent-lie-algebra`)는 **1 부터** 센다 |
| 두 부분집합의 교환자 | $\operatorname{Comm}(A, B)$ | 같은 항목. {aba⁻¹b⁻¹} 라는 **집합**이고 부분군은 ⟨Comm(A, B)⟩ 로 적는다. Comm(A, A) = Comm(A)(군론 2). [A, B] 를 쓰지 않는다(리 괄호, 지표 [G : H]) |
| 프라티니 부분군 | $\operatorname{Frat}(G)$ | `frattini-subgroup`. 극대 부분군 전체의 교집합, 극대 부분군이 없으면 G. 책의 Φ(G) 는 원분다항식 Φ_n 과 섞여 쓰지 않는다 |
| 피팅 부분군 | $\operatorname{Fit}(G)$ | `fitting-subgroup`. **유한군에만.** 책의 F(G) 는 자유군 F(S) 와 섞여 쓰지 않는다. O_p 는 그 항목 안에서만 |
| 체 위의 2차 특수선형군 | $SL_2(F)$ | `special-linear-group-of-degree-two`. **아무 체**. F = ℝ, ℂ 이면 행렬군 강의의 `special-linear-group` 과 같은 군. 일반 체 위의 SL_n(F) 에는 기호를 두지 않는다(행렬식이 1 인 부분군 S 는 `order-of-general-linear-group-over-a-finite-field` (3)의 그 항목 안 이름). SL₂(ℤ) 는 체 위의 것이 아니다 |
| 2 × 2 행렬 넷 | $u(b)$, $l(c)$, $h(a)$, $w$ | 같은 항목. u(b) = (1 b; 0 1), l(c) = (1 0; c 1), h(a) = diag(a, a⁻¹), w = (0 1; −1 0). **u 는 인수가 하나이면 이것, 셋이면 UT₃ 의 것**이다 |
| u(b) 전체 | $U$ | 같은 항목. 8단원에서 쓴다. 유니터리 군 U(n), 가역원군 U(n) 과 다르다 |
| 2차 사영특수선형군 | $E$, $\operatorname{PSL}_2(F)$ | `simplicity-of-psl2`. E = {I₂, −I₂}, SL₂(F)/E. **원소의 개수로 PSL₂(q) 라 쓰지 않고** "원소가 7개인 체 F 의 PSL₂(F)"라 한다. 자유군 강의의 모듈러 군은 SL₂(ℤ)/E 로 적고 이 기호를 쓰지 않는다 |
| 사영직선 | $\mathbb{P}^1(F)$ | 대수곡선 입문의 것. SL₂(F) 가 작용한다 |
| 색칠과 순환의 수 | $k$, $c(g)$ | `counting-colorings-by-orbits`. c(g) 는 유한집합 위에서 ⟨g⟩ 의 궤도의 개수(군의 작용 강의의 c(σ)) |

**항목 안에서만 쓰는 이름**(다른 항목에서 인용하지 않는다): `automorphism-group-of-cyclic-groups` 의 λ_P, ψ_a, `order-of-general-linear-group-over-a-finite-field` 의 ℓ_k 와 S, `internal-semidirect-product` 와 `holomorph-of-a-group` 의 θ, `isomorphism-of-semidirect-products` 의 u(h)(N 의 원소이고 행렬이 아니다), `schreier-refinement-theorem` 의 P_i 와 Q_j(끼워 넣은 열), `composition-series` (5)의 H_S 꼴의 역상, `complements-of-an-abelian-normal-subgroup` 의 **d(S, T)**(두 대표계의 차이, 거리가 아니다)와 **H_S**(여부분군), `burnside-basis-theorem` 과 `maximal-subgroups-of-p-groups` 의 d = dim G/Frat(G)(약수의 개수, 거리와 다르고 함수 기호로 쓰지 않는다), `frattini-subgroup-examples` 의 m.

## 용어

- **자기동형**, **자기동형군**, **내부자기동형**: `automorphism-group-of-a-group`. 여기서 φ 는 자기동형이고, `automorphism-group-of-cyclic-groups` 에서 φ(n) 은 오일러 피이다. "외부자기동형"은 정의하지 않았다.
- **특성부분군**: `characteristic-subgroup`. 모든 자기동형이 자신 안으로 보내는 부분군. 특성다항식, 표수, 특성함수와 상관없다. 준동형의 상까지 지키는 부분군에는 이름이 없다.
- **기본 아벨 p-군**, **기본 아벨군**: `elementary-abelian-group`. 모든 원소의 p제곱이 e 인 **유한** 아벨군이고 자명군은 모든 p 에 대해 기본 아벨 p-군이다. "유한 아벨군의 기본정리"와 이름만 닮았다. ℤ_p 위의 벡터공간 구조가 하나뿐이다((1)).
- **여부분군**: `internal-semidirect-product`. 정규부분군 N 에 대하여 N ∩ H = {e}, NH = G 인 부분군 H. 유일하지 않으므로 "N 의 여부분군 하나"라 한다. 여집합, 직교 여공간과 다르다. **내부 반직곱**은 G 가 N 과 그 여부분군으로 나뉜다는 말이고 켤레 작용이 α 이다. 군론 2 의 내부 직곱은 여부분군도 정규일 때이다((5)).
- **데데킨트 등식**: `internal-semidirect-product` (7)과 `zassenhaus-lemma` (1)에 **같은 진술이 두 번** 있다. 4단원 안에서는 뒤의 것을, 그 밖에서는 앞의 것을 인용한다. 데데킨트 절단, 데데킨트의 분해 정리와 다르다.
- **군의 짧은 완전열**, **확대**, **갈라짐**, **갈라진다**: `split-extension`. 가군의 완전열(`exact-sequence-of-modules`)과는 아벨군에서 같은 말이다((1)). 1 → N → E → Q → 1 에서 E 가 "Q 의 N 에 의한 확대"이다(책에 따라 N 과 Q 의 자리가 반대이다). 체의 확대와 구별해 "군의 확대"라 한다. "갈라짐"은 Q → G 인 준동형이고, 소수의 갈라짐·켤레류의 갈라짐·분해체와 상관없다.
- **항**, **인자**, **세분**, **동치**, **되풀이가 없다**: `equivalent-subnormal-series`. 부분군의 열·길이·부분정규열은 다항식환과 체 `solvable-group` 의 것이고 **되풀이와 길이 0 을 허락**한다. 세분은 구간의 분할의 세분, 동치는 행렬의 동치·부호의 동치와 다르고, 인자는 가군의 불변 인자와 다르다.
- **조성열**: `composition-series`. 인자가 모두 단순군인 부분정규열. 단순군은 자명군이 아니므로 되풀이가 없고, 자명군의 조성열은 길이 0 이다. 문헌처럼 "세분할 수 없는 열"로 정의한 것과 같다는 것은 (3). 가군의 조성열은 가환대수 입문(`commutative-algebra-intro.md`) `composition-series-of-a-module` 이고, 아벨군을 ℤ-가군으로 보면 두 뜻이 같다((5)).
- **조성인자**, **S 와 동형인 인자의 개수**: `jordan-holder-theorem` (4). **조성열이 있는 군에만** 쓴다. "**조성인자가 개수까지 같다**"((6))도 정한 말이다. "중복도"라 하지 않는다.
- **중심열**, **멱영군**, **멱영 단계**: `nilpotent-group`. 단계는 Zu_c(G) = G 인 가장 작은 c(자명군은 0). 선형대수 4 의 멱영사상·멱영행렬과 다른 말이고, UT₃ 에서도 둘을 잇는 진술은 없다.
- **극대 부분군**: `maximal-subgroup`. 포함 관계로 극대인 진부분군. 군의 작용 강의의 "극대 p-부분군"(p-부분군 가운데 극대), 극대 아이디얼과 다르다. **극소 정규부분군**(`minimal-normal-subgroup`)은 자명하지 않은 정규부분군 가운데 극소인 것이다.
- **비생성원**: `frattini-subgroup`. 어떤 생성 집합에서도 뺄 수 있는 원소. 생성 집합이 **극소**라는 말은 `burnside-basis-theorem` 의 것이고(원소를 하나라도 빼면 생성하지 못한다) 원소의 개수가 가장 적다는 말이 아니다. p-군에서는 둘이 같다((4)).
- **차이**: `complements-of-an-abelian-normal-subgroup`. 두 왼쪽 대표계의 차이 d(S, T) 는 N 의 원소이고 집합의 차가 아니다.
- **홀 부분군**: `hall-subgroup`. 사람 이름(Philip Hall)이고 **홀수와 무관하다.** 원소의 개수와 지표가 서로소인 부분군. 매칭의 홀의 정리는 다른 사람의 다른 정리이다. 가해군에 관한 것은 "가해군의 홀 부분군"(`hall-theorem`)이라 한다.
- "순환수"와 "p-complement"는 별명과 출처의 말로만 나온다. 진술에서는 "원소가 n개인 군이 모두 순환군이다"라고 쓴다. 매듭 강의나 그래프의 순환과 상관없다.
- **이중 추이적**: `iwasawa-criterion` 이 **아무 군과 아무 집합으로 넓힌다**(원소가 둘 이상인 집합). 유한이면 표현론 강의의 `doubly-transitive-actions` 와 같은 말이다.
- **번사이드의 이름이 붙은 것**: `burnside-orbit-counting`(**번사이드 보조정리**, 궤도의 개수), `burnside-paqb-theorem`(표현론 2, p^a q^b 정리), `burnside-basis-theorem`(번사이드 기저 정리). p^a q^b 정리의 진술 (2)와 별명에 "번사이드 정리"가 있으므로, 새 글에서는 셋을 온전한 이름으로 부른다. 표현론의 `orbit-counting-by-characters` (2)와 번사이드 보조정리는 같은 등식이고 증명이 다르다.
- **색칠**: `counting-colorings-by-orbits`. 유한집합 Y 에서 원소가 k개인 색의 집합 C 로 가는 함수이고 **이웃 조건이 없다.** `graph-coloring` 의 "올바른" 색칠과 다르다. **목걸이**는 돌리기만, **팔찌**는 돌리기와 뒤집기를 같게 본 것이고 구슬이 n개이다(팔찌는 n ≥ 3).
- 양자 정보와 양자 계산 입문(`quantum-information-intro.md`)과 겹치는 것: 그 강의의 N(S) 는 이 강의의 C_G(H)(`centralizer-of-a-subgroup`)에 해당하는 것을 파울리 군에서 따로 정한 것이다.
- 가군 2(`modules-2.md`)와 겹치는 것: 피팅 부분군 Fit(G) 와 그 강의의 **피팅 아이디얼** Fitt_j(M)(`fitting-ideals`)은 다르다. 군의 확대가 갈라지면 반직곱이고, 가군의 확대(`extensions-of-modules`)가 갈라지면 직합이다.
- 군 코호몰로지 입문(`group-cohomology-intro.md`)과 겹치는 것: 그 강의의 **단면**은 함수이고 **갈라짐**은 여기와 같이 준동형인 단면이 있는 것이다. 두 대표계의 차이 d(S, T) 를 그대로 쓰며(θ_S(g) = d(gS, S)) 코경계 사상 dⁿ 과 다르다. **정규 p-여부분군**(`burnside-normal-p-complement-theorem`)은 정규부분군이고 실로우 p-부분군이 그 여부분군이다. 번사이드의 이름이 붙은 정리가 하나 더 있다.
- 퀴버의 표현론 입문(`quiver-representations-intro.md`)과 겹치는 것: **피팅 분해**(`fitting-lemma-for-modules`)는 피팅 부분군과 이름만 같다. 크룰–슈미트 정리(`krull-schmidt-theorem`)는 가군의 것이고 군의 것이 아니다.

## 증명되어 번호로 인용하는 것

군론 3 1단원(자기동형군과 특성부분군)에서 증명되어 번호로 인용하는 것: `automorphism-group-of-a-group` (1)–(8)((1) S_G 의 부분군 (2) G → Aut(G) 의 핵은 Z(G), G/Z(G) ≅ Inn(G) (3) φc_gφ⁻¹ = c_{φ(g)}, Inn(G) 는 정규 (4) Inn(G) 가 자명 ⇔ 아벨 (5) 동형인 군의 자기동형군 (6) 생성 집합 위에서 정해진다 (7) |Aut(G)| 는 (|G| − 1)! 의 약수 (8) 역원 함수), `automorphism-group-of-cyclic-groups` (1)–(5)((1) Aut(ℤ_n) ≅ U(n) (2) 유한 순환군, φ(n)개 (3) 무한 순환군은 2개 (4) 순환군이 되는 n; 원소가 p개·p^k개일 때 (5) ℤ₈), `characteristic-subgroup` (1)–(7)((1) φ(H) ⊆ H 만 보면 된다 (2) 정규이다 (3)(i) 정규의 특성은 정규 (ii) 특성의 특성은 특성 (4) 중심, 교환자 부분군과 유도열, T_m 과 P_m (5) 원소의 개수로 하나뿐인 부분군, 순환군의 부분군, 정규인 실로우 부분군, gcd(|N|, [G : N]) = 1 인 N (6) 자기동형으로 닫힌 집합이 생성하는 부분군 (7) 교집합), `elementary-abelian-group` (1)–(7)((1) ℤ_p 위의 벡터공간 (2) 부분군 = 부분공간, 준동형 = 선형사상 (3) p^n개, 개수가 같으면 동형 (4) Aut(G) ≅ GL_n(ℤ_p) (5) 순환인 경우 (6) 원소 4개이면 S₃ (7) 특성부분군은 {e} 와 G), `order-of-general-linear-group-over-a-finite-field` (1)–(4)((1) 일차독립인 열의 수 (2) |GL_n(F)| (3) 행렬식이 1 인 것 (4) 원소가 4, 9, 8개인 기본 아벨군의 자기동형 6, 48, 168개. 부분공간을 세는 쪽은 분할 강의의 `number-of-subspaces-over-finite-field`), `centralizer-of-a-subgroup` (1)–(5)((1) 기초 (2) **N/C 정리** (3) 정규일 때 (4) 가장 작은 소인수를 위수로 갖는 정규부분군은 중심 안에 (5) 순환인 H 와 gcd 조건이면 N_G(H) = C_G(H)), `core-of-a-subgroup` (1)–(5)((1) 켤레들의 교집합, 작용의 핵 (2) 지표가 n 이면 그 지표는 n! 의 약수, 무한군도 (3) **지표가 가장 작은 소인수이면 정규** (4) 단순군의 부분군의 지표 (5) 단순군의 추이적 작용).

군론 3 2단원(반직곱)에서 증명되어 번호로 인용하는 것: `semidirect-product` (1)–(8)((1) 군, 역원 (2) 두 성분 (3) 켤레 = 작용 (4) 원소의 개수 (5) 직곱인 경우 (6) 아벨인 경우 (7) 반직곱에서 나가는 준동형 (8) 한쪽이 자명), `internal-semidirect-product` (1)–(8)((1) 안과 밖의 반직곱 (2) 표현의 유일성 (3) H ≅ G/N (4) 개수로 하는 판정 (5) 여부분군이 정규일 때 (6) 켤레와 켤레인 여부분군 (7) 데데킨트 등식 (8) 부분군과 몫군으로 내려가기), `isomorphism-of-semidirect-products` (1)–(5)((1) 두 동형사상으로 옮기기 (2) H, N 의 자기동형 (3) H 가 순환이고 상이 켤레이면 동형 (4) 서로소일 때의 역 (5) 내부자기동형으로 작용하면 직곱), `split-extension` (1)–(6)((1) 기초, 가군의 완전열과의 일치 (2) 갈라짐과 여부분군의 전단사 (3) 갈라짐 ⇔ 반직곱 (4) 몫이 자유군(유한한 기저)이거나 무한 순환군이면 갈라진다 (5) 갈라지지 않는 예 ℤ₄, ℤ, Q₈ (6) 양 끝이 가운데를 정하지 않는다), `holomorph-of-a-group` (1)–(5)((1) G 위의 작용 (2) S_G 에서 정칙 표현의 상의 정규화 부분군 (3) 반직곱에서 홀로모프로 (4) Hol(ℤ_n), n = 3, 4, 6 이면 D_n, Hol(ℤ₂ × ℤ₂) ≅ S₄ (5) Aut(D_n) ≅ Hol(ℤ_n), n ≥ 3), `semidirect-product-examples` (1)–(7)((1) ℤ_n ⋊_r ℤ_m (2) D_n 과 무한 이면체군 (3) S_n (4) S₄, A₄ (5) ℤ₃ ⋊_{−1} ℤ₄ (6) 법 n 의 일차함수의 군 (7) GL_n(F)), `presentation-of-semidirect-product` (1)–(3)((1) 일반 (2) ℤ_n ⋊_r ℤ_m 의 표시와 표준꼴 (3) r^m ≡ 1 이 아닐 때 군이 작아진다).

군론 3 3단원(작은 군의 분류)에서 증명되어 번호로 인용하는 것: `nonabelian-groups-of-order-pq` (1)–(6)((2) r 의 존재와 무관함 (3) 서로 다른 두 군 (4) **분류** (5) 비아벨인 쪽의 구조 (6) p = 2 이면 D_q), `groups-of-order-12` (1)–(4)((1) D_{2p} 의 다른 꼴 (2) n₃ = 4 이면 A₄ (3) 다섯 군 (4) 분류), `groups-of-order-4p` (1)–(4)(**p ≥ 5**. (4) 분류: p ≡ 1 (mod 4) 이면 다섯, 아니면 네 가지), `groups-of-order-2p-squared` (1)–(5)((1) 제곱이 e 인 자기동형으로 나누기 (2) **B ⋊_{−1} ℤ₂** (3) 지표가 2 인 홀수 아벨 부분군이 있는 군 (4)(5) 다섯 가지, p 는 홀수), `groups-of-order-p-cubed` (1)–(6)((1) **u(a, b, c), UT₃(F)** 의 계산 (2) 비아벨일 때의 중심과 교환자 부분군 (3) p 가 홀수이면 p제곱이 준동형 (4) 비아벨인 두 군 (5) 분류 (6) 다섯 가지), `groups-of-order-30` (1)–(4)((1) 지표가 2 인 홀수 순환 부분군이 있는 군 (2) 원소가 15개인 정규부분군 (3)(4) 네 가지), `table-of-groups-of-small-order` (1)–(3)(**1 ≤ n ≤ 31, n ≠ 16, 24**. (1) 목록 (2) 가짓수 (3) 모두 아벨군인 n. n ≤ 11 은 군론 2 의 `groups-of-small-order`).

군론 3 4단원(조성열과 조르당–횔더 정리)에서 증명되어 번호로 인용하는 것: `equivalent-subnormal-series` (1)–(9)((1) 인자가 자명 ⇔ 이웃이 같다 (2)(3) 세분과 동치의 성질 (4) 되풀이가 없는 열의 길이 (5)(6) K^♭ (7) 원소의 개수의 곱 (8) 자명군 (9) 동형으로 옮기기), `zassenhaus-lemma` (1)(2)((1) 데데킨트 등식 (2) **자센하우스 보조정리**), `schreier-refinement-theorem` (1)(2)((1) 끼워 넣은 열 (2) **슈라이어 세분 정리**), `composition-series` (1)–(6)((3) 세 조건의 판정 (4) 유한군에는 있고 부분정규열을 조성열로 세분한다 (5) N 과 G/N 으로 이어 붙이고 나누기 (6) 아벨군은 유한일 때만), `jordan-holder-theorem` (1)–(6)(조성열이 있는 군. (1) **조르당–횔더 정리** (2) 모든 부분정규열을 조성열로 세분 (3) 길이의 합 (4) **조성인자**와 개수 (5) 세어서 짝짓기 (6) **개수까지 같다**), `composition-factors-of-solvable-groups` (1)–(5)((1) 가해인 단순군 (2) 판정 (3) 소수마다의 개수와 길이 (4) 원소의 개수가 같은 가해군 (5) p-군의 정규부분군으로 된 조성열), `composition-series-examples` (1)–(5)(순환군, S₄, S_n, D_n, A₅ × ℤ₂ 와 S₅).

군론 3 5단원(멱영군)에서 증명되어 번호로 인용하는 것: `upper-central-series` (1)–(5)((1) 특성부분군 (2) Zu_{k+1}/Zu_k = Z(G/Zu_k) (3) 멈춤 (4) 몫군 (5) 전사 준동형), `lower-central-series` (1)–(5)((1) 두 정규부분군의 교환자 (2) 특성부분군, 멈춤 (3) 유도열과의 비교 (4) 몫에서 중심에 든다 (5) 준동형과 부분군), `nilpotent-group` (1)–(6)((1) 중심열의 항은 두 열 사이에 있다 (2) 판정 (3) 단계 0, 1, 2 (4) 가해군이다 (5) 중심이 자명하지 않다 (6) 동형), `subgroups-and-quotients-of-nilpotent-groups` (1)–(5)((1) 부분군, 상, 몫군 (2)(3) 직곱 (4) 중심으로 나누기 (5) p-군과 그 단계), `maximal-subgroup` (1)–(7)((1) 유한군에서의 존재 (2) 지표가 소수 (3) 정규일 때 (4) N_G(M) (5) 동형과 켤레 (6) 몫군 (7) (ℚ, +) 에는 없다), `normalizers-in-nilpotent-groups` (1)–(5)((1) N_G(H) ≠ H (2) 극대 부분군은 정규이고 지표가 소수 (3) 중심과 만난다 (4) H⟨Comm(G)⟩ = G 이면 H = G(유한군) (5) p-군), `frattini-argument` (1)–(3)((1) **프라티니 논법** (2) N_G(P) 를 품는 부분군 (3) 지표), `finite-nilpotent-groups` (1)(2)((1) 일곱 조건: 실로우 부분군이 모두 정규, 그 직곱, 극대 부분군이 정규 등), `nilpotent-group-examples` (1)–(5)((1) D_n (2) S_n, A_n (3) UT₃(F) (4) 무한 이면체군 (5) Q₈).

군론 3 6단원(프라티니 부분군과 유한 p-군)에서 증명되어 번호로 인용하는 것: `frattini-subgroup` (1)–(6)((2)(3) 비생성원 (4) 몫군 (5) 정규부분군의 것 (6) 양 끝, Frat(ℚ) = ℚ), `nilpotency-of-frattini-subgroup` (1)–(3)((1) Frat(G) 는 멱영 (2) N/Frat(G) 가 멱영이면 N 도 (3) 네 조건), `burnside-basis-theorem` (1)–(7)((1) Frat 은 교환자와 p제곱이 생성 (2) 기본 아벨인 몫 (3) 생성 판정 (4) **번사이드 기저 정리** (5) 전사 준동형 (6) 부분군 (7) p = 2), `maximal-subgroups-of-p-groups` (1)–(4)((2) 개수 (p^d − 1)/(p − 1) (3) 순환군의 판정 (4) 비아벨이면 d ≥ 2), `minimal-normal-subgroup` (1)–(5)((1) 존재 (2) 가해군에서는 기본 아벨 p-군 (3) 가해군의 극대 부분군의 지표는 소수의 거듭제곱 (4) 멱영군 (5) 특성부분군), `fitting-subgroup` (1)–(4)((2) 가장 큰 멱영 정규부분군 (3) 중심과 Frat(G) 를 품는다 (4) 가해군에서 C_G(Fit(G)) ⊆ Fit(G)), `frattini-subgroup-examples` (1)–(5)(순환군, D_n, S_n, 서로소인 직곱, Q₈ 과 UT₃(ℤ_p)).

군론 3 7단원(슈어–차센하우스 정리와 홀 부분군)에서 증명되어 번호로 인용하는 것: `complements-of-an-abelian-normal-subgroup` (1)–(4)((1)(2) 차이의 성질 (3) 서로소이면 여부분군이 있다 (4) 켤레이다), `schur-zassenhaus-theorem` (1)–(4)((1) **존재** (2) 반직곱 (3) 짧은 완전열은 갈라진다 (4) 정규인 실로우 부분군), `conjugacy-of-complements` (1)–(4)((1) N 이 가해 (2) G/N 이 가해 (3) 다른 부분군을 여부분군 안으로 옮기기 (4) 원소의 개수로 하는 충분조건), `hall-subgroup` (1)–(5)((1) 지표가 서로소인 두 부분군 (2) 기초 (3) 교집합과 몫 (4) 정규인 것은 하나뿐 (5) **A₅ 에는 15개·20개인 것이 없다**), `hall-theorem` (1)–(4)(유한 가해군. (1) 존재 (2) 켤레 (3) 포함 (4) 개수), `hall-converse` (1)–(3)((1) 지표가 둘씩 서로소인 가해 부분군 셋 (2) 홀 부분군이 모두 있으면 가해 (3) 판정), `cyclic-numbers` (1)–(3)((1) gcd(n, φ(n)) = 1 (2) 소인수로 하는 판정 (3) 약수).

군론 3 8단원(작은 단순군과 궤도 세기)에서 증명되어 번호로 인용하는 것: `simple-groups-of-order-less-than-60` (1)–(4)((1) 위수 p 인 원소의 개수 (2) 원소가 60개보다 적으면 단순 ⇔ 소수 개 (3) 모두 가해 (4) A₅ 가 가장 작다. 증명은 p^a q^b 정리를 쓴다), `simple-group-of-order-60` (1)–(4)((3) **A₅ 와 동형** (4) 비가해인 것도), `special-linear-group-of-degree-two` (1)–(8)((1) GL₂(F) 의 정규부분군 (2) 네 행렬의 계산 (3) 생성 (4) 중심 (5) 위수가 2 인 원소 (6) q(q² − 1)개 (7) |F| ≥ 4 이면 교환자 부분군이 전체 (8) |F| = 2, 3), `iwasawa-criterion` (1)–(4)((1) 정규부분군은 추이적 (2) G = NA (3) **이와사와 판정법** (4) 이중 추이적인 경우), `simplicity-of-psl2` (1)–(6)((1) 사영직선 위의 작용 (3) 원소의 개수 (4) SL₂(F) 의 정규부분군 (5) **|F| ≥ 4 이면 단순** (6) |F| = 2, 3 은 아니다), `small-projective-special-linear-groups` (1)–(7)((2) |F| = 2 는 S₃ (3) 3 은 A₄ (4) 원소가 24개인 SL₂ (5) 4, 5 는 A₅ (6) 5 의 SL₂ 는 가해가 아니다 (7) 7 은 원소가 168개인 단순군), `burnside-orbit-counting` (1)–(4)((1) **번사이드 보조정리** (2) 추이적이면 고정점이 없는 원소 (3) 진부분군의 켤레들은 유한군을 덮지 못한다 (4) 교환되는 쌍의 수), `counting-colorings-by-orbits` (1)–(4)((1) 고정되는 색칠의 수 (2) 색칠의 궤도의 수 (3) 목걸이 (4) 팔찌, n ≥ 3).

- **비가환환 입문**(`noncommutative-algebra-intro.md`)과 겹치는 이름: `burnside-theorem-on-matrix-algebras` 도 번사이드의 이름이 붙은 정리이다. 내부자기동형은 대수의 것도 있다.
