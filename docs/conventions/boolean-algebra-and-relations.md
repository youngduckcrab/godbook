# 표기와 약속: 관계의 폐포와 불 대수 (`boolean-algebra-and-relations`)

## 강의 전체에서 지킨 것

- 5단원 36항목. 받아들이는 사실과 선택 공리를 쓰지 않는다.
- **합성 S ∘ R 은 R 을 먼저 지난다**(함수의 합성과 같은 차례). 출처(Doerr–Levasseur)의 rs 는 r 을 먼저 지나므로 옮길 때 차례가 바뀐다.
- **불 대수는 연산의 공리 (B1)–(B5)로 정하고** 순서는 a ∨ b = b 로 그다음에 정한다. 결합법칙은 공리에 들어 있다. 0 = 1 을 허락하므로 원소가 하나인 불 대수도 있다. 표현 정리는 유한한 것만 다룬다.
- 합류성, 순서격자, 버코프의 표현 정리, 계산 복잡도의 불 회로와 논리식, 불 함수의 민감도, 초입방체 그래프는 증명에 쓰지 않고 글에서 링크만 한다. 알고리즘 입문과는 서로 인용하지 않는다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 관계의 합성, 역, 항등 | $S \circ R$, $R^{-1}$, $i_A$ | `composition-of-relations` |
| 관계의 거듭제곱 | $R^n$ | `powers-of-a-relation`. R⁰ = i_A. 곱집합이 아니다 |
| 관계의 행렬 | $M_R$, $\star$, $\le$ | `matrix-of-a-relation`. 0-1 행렬과 **불 곱**. M_{S∘R} = M_R ⋆ M_S 로 **차례가 뒤집힌다** |
| 폐포 | $\operatorname{rc}(R)$, $\operatorname{sy}(R)$, $\operatorname{tc}(R)$ | 반사·대칭·추이 폐포. R⁺ 로 쓰지 않는다 |
| R 이 생성하는 동치관계 | $\sim_R$ | `generated-equivalence-relation` |
| 와셜 알고리즘 | $W_k$ | 속 원소가 모두 k 이하인 길로 이어지는 쌍의 집합(행렬이 아니라 관계) |
| 괄호를 모두 친 식 | $\operatorname{Expr}_V$, $(s \ast t)$, $h(w)$ | h 는 여는 괄호의 수 − 닫는 괄호의 수 |
| 식의 값, 대입 | $\operatorname{val}_a$, $\operatorname{sub}_\sigma$ | `functions-on-parenthesized-expressions` |
| 불 대수 | $(B, \vee, \wedge, {}', 0, 1)$ | 여원은 a′. 뒤집은 것은 $B^{\mathrm{op}}$ |
| 보기 | $\{0,1\}^n$, $\operatorname{FC}(X)$, $\operatorname{Div}(30)$ | FC(X)는 유한하거나 여집합이 유한한 부분집합 |
| 원자 | $\operatorname{At}(B)$, $\varphi(b)$ | φ(b)는 b 아래의 원자의 집합 |
| 불 함수 | $\mathrm{BF}_n$, $x_i$, $x_i^{c}$ | x_i^1 = x_i, x_i^0 = x_i′. 거듭제곱이 아니다 |
| 최소항, 최대항 | $m_a$, $M_a$ | m_a 는 점 a 에서만 1, M_a 는 a 에서만 0 |
| 자리 바꾸기 | $a[i := c]$, $f[i := c]$ | |
| 만들 수 있는 함수 | $[\Omega]_n$ | `functionally-complete-set`. 연산은 AND, OR, NOT, IMP, NAND, NOR, XOR, MAJ, ZERO, ONE |
| 곱항 | $s \in \{0,1,\ast\}^n$, $\ell(s)$, $Q(s)$, $p_s$ | `boolean-term-and-implicant`. ℓ 은 글자의 수, Q(s)는 덮는 점의 집합(**부분정육면체**), p_s 는 함수 |
| 곱의 합, 비용 | $E$, $(\lvert E\rvert, \ell(E))$ | **항의 수를 먼저**, 같으면 글자의 수를 견준다 |
| 콰인–매클러스키 | $L_w$, $P$ | N, U 는 `essential-prime-implicant` 안의 이름 |

## 용어

- **길**(관계의 것), **속 원소**, **기저 단계**·**재귀 단계**(구조적 귀납법), **괄호를 모두 친 식**, **바깥 연산 기호**, **여원**, **쌍대 원리**, **원자**.
- **최소항 표준형**·**최대항 표준형**(논리합·논리곱 표준형이라 하지 않는다), **글자**(리터럴이라 하지 않는다), **곱항**·**함축항**·**주항**·**꼭 필요한 주항**, **최소식**, **카르노 맵**.
- **최소항**(minterm)은 가장 작은 원소도 최소식도 아니다.

## 다른 강의와 겹치는 이름과 기호

- **폐포**는 위상의 폐포, 매트로이드의 cl_M 과 다르다. R⁺ 는 `partial-order` 에서 다른 뜻이다.
- M_R: 자유군과 덮개 공간(`free-groups-and-covering-spaces.md`)의 **관계 행렬**은 군의 표시의 관계식을 적은 정수 행렬이다.
- R 이 생성하는 동치관계: 람다 계산 `confluence-of-a-relation` 은 같은 것을 → 의 열로 적는다.
- At(B)는 `geometric-lattice` 의 At_L 과 같은 뜻이다. 논리의 **원자 논리식**과 다르다. Div(30)은 정수론의 Div(n)과 같은 집합이고, B^op 은 반대환·반대 범주와 기호만 같다.
- **기저 단계**는 벡터공간의 기저와 관계없다. 수학적 귀납법의 것은 기초 단계·귀납 단계이다.
- 계산 복잡도(`computational-complexity-intro.md`)의 리터럴은 이 강의의 글자이고, 논리곱 표준형은 최대항 표준형보다 넓다(절이 변수를 모두 가질 필요가 없다). **불 함수**는 스펙트럼 그래프 이론 `sensitivity-of-boolean-functions` 와 같은 뜻이다.
- **자기쌍대**(볼록 최적화의 뿔, 통계역학의 격자), **아핀**(아핀 사상), **표준형**(부호 이론의 생성 행렬)은 다른 뜻이다. [Ω]_n 의 Ω 는 연산의 집합이고 점근 표기나 표본공간이 아니다. ⋆ 는 호지 별이 아니고, ⊕ 는 여기서 XOR 이다.
- 올바른 괄호열의 집합 D 는 오토마타 강의의 것과 글자만 다르다(여기는 괄호 기호).

## 증명되어 번호로 인용하는 것

관계의 폐포와 불 대수 1단원(관계의 합성과 폐포): `composition-of-relations` ((1) 결합 (3) 역 (4) 단조 (5) 합집합 (6) 함수의 합성과 같다 (7) 반사·대칭·추이를 포함관계로), `powers-of-a-relation` ((1) **R^n 과 길이 n 인 길** (2) 지수법칙), `matrix-of-a-relation` ((1) 전단사, 2^{mn} (4) 합성 (5) 거듭제곱 (6) 세 성질), `reflexive-and-symmetric-closure` ((2) 폐포가 있을 조건 (3) R ∪ i_A (4) R ∪ R⁻¹), `transitive-closure` ((1) 가장 작다 (2) **길이 있다** (3) 추이적 ⇔ tc(R) = R (4) 반사·추이 폐포), `transitive-closure-on-a-finite-set` ((1) 짧은 길 (2) 유한한 합집합 (4) 되풀이 제곱), `warshall-algorithm` ((1) W_k 의 뜻 (2) 올바르다 (3) 덮어써도 된다 (4) n³), `generated-equivalence-relation` ((1) 가장 작은 동치관계 (2) 앞뒤로 이은 길 (3) 폐포의 차례 (5) 변하지 않는 값).

2단원(구조적 귀납법): `structural-induction` ((4) 재귀적으로 정의된 집합 (5) 자연수), `parenthesized-expression` ((2) h = 0 (3) 진앞부분은 h ≥ 1 (4) 진앞부분은 식이 아니다), `unique-readability-of-parenthesized-expressions` ((1) **읽는 방법은 하나**), `functions-on-parenthesized-expressions` ((1) 재귀로 정하는 함수 (3) 개수 (4) 대입과 값), `parenthesis-strings-from-rules` ((1) 두 규칙이 같은 집합 (2)(3) 읽는 방법).

3단원(불 대수): `boolean-algebra`의 (B1)–(B5), `boolean-algebra-examples` ((1) 𝒫(X) (2) B^I (3) 부분 불 대수), `duality-in-boolean-algebras` ((1) B^op (3) **쌍대 원리**), `laws-of-boolean-algebra` ((1) 멱등 (2) 지배 (3) 흡수 (4) 여원은 하나 (5) a″ = a (6) 드모르간 (8) 여원이 낀 흡수 (9) 합치기 (10) 0 = 1), `order-of-a-boolean-algebra` ((1) a ≤ b 의 같은 조건 넷 (2) 부분순서 (3) 상한과 하한 (5) 여러 원소), `boolean-algebra-isomorphism` ((2) 덜 확인해도 된다 (3) 순서 (5) 여원을 취하는 함수는 B 에서 B^op 으로의 동형), `atom-of-a-boolean-algebra` ((1) 같은 조건 (3) 서로 다른 두 원자의 ∧ 는 0 (4) 유한하면 아래에 원자가 있다), `structure-of-finite-boolean-algebras` ((1) **φ 는 B 와 𝒫(At(B))의 동형** (3) 2^{|At(B)|} (4) 크기가 같으면 동형).

4단원(불 함수와 표준형): `boolean-function` ((2) 2^{2^n} (3) f ↔ f⁻¹({1})), `minterm-and-maxterm` ((2) 한 점 (3) M_a = m_a′ (5) BF_n 의 원자는 최소항), `minterm-and-maxterm-normal-forms` ((1)(2) 두 표준형 (3) 하나뿐 (5) 섀넌 전개), `functionally-complete-set` ((3) 갈아 끼우기 (4) 완전한 예 (5) 판정), `nand-and-nor-are-complete` (3), `incomplete-sets-of-boolean-operations` ((1) 아핀의 판정 (2) 다섯 성질은 이어진다 (3) **공유하면 완전하지 않다**), `single-complete-binary-operations` ((1) 혼자 완전한 2변수 연산은 NAND 와 NOR 뿐).

5단원(식과 회로의 간소화): `boolean-term-and-implicant` ((1) 덮는 점 2^{∗의 수} (2) 포함 (3) 합치기 (4) 3ⁿ), `prime-implicant` ((1) 글자 하나씩 지워 보면 된다 (2) 주항으로 넓히기 (3) 주항이 모두 덮는다), `minimal-sum-of-products` ((2) 있다), `minimal-expressions-use-prime-implicants` ((1) 바꾸기 (2) **최소식의 항은 모두 주항**), `quine-mccluskey-method` ((2) P 는 주항 전체 (3) 올바르다), `essential-prime-implicant` ((1) 반드시 들어간다 (3) 남은 점 (4) 남은 점이 없으면 최소식은 하나), `karnaugh-map` ((1) 이웃 (3) 곱항과 직사각형 (4) 함축항과 주항. n = 3, 4).
