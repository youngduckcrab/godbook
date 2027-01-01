# 미분체와 초등함수로 적분하기 (`differential-fields-and-elementary-integration`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`.

## 강의 전체에서 지킨 것

- 8단원 62개 항목. 분야는 field-theory 55개, 나머지는 ring-theory(`partial-fractions-over-a-field`, `extension-of-a-discrete-valuation-ring`), complex-analysis(`field-of-meromorphic-functions`, `holomorphic-roots-of-polynomials`), real-analysis(`integrals-of-real-rational-functions`), ordinary-differential-equations(`linear-equations-on-a-disk`), algebraic-geometry(`coordinate-ring-of-invertible-matrices`). **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.** 대수적 폐포 대신 유한한 분해체를 쓴다.
- **미분은 대수의 연산이다.** 합을 보존하고 곱의 법칙을 만족하는 함수이면 되고 극한이 없다. 환은 단위원을 갖는 가환환이고 0 ≠ 1 이다. 영함수도 미분이다.
- **표수의 가정은 진술마다 적는다.** 대부분 표수 0 이다. `derivation-of-a-ring`, `derivation-on-a-field-of-fractions`, `derivations-on-a-rational-function-field`, `wronskian-over-a-differential-field` 는 표수를 가정하지 않는다. 표수가 소수이면 유한 확대로 미분이 늘어나지 않을 수 있다(`differential-field-examples` (4)).
- **상수체의 가정은 셋으로 갈린다.** 초등 확대와 리우빌 확대의 정의는 새 상수를 허락한다. 초등적분에 관한 리우빌 정리는 Const(L) = Const(K) 를 가정한다(대수적으로 닫혔다는 것은 필요 없다). 피카르–베시오 확대의 존재·유일성·갈루아 대응은 상수체가 **대수적으로 닫힌 체**라고 가정한다. Mer(G) 안에서는 상수체가 늘 ℂ 라 앞의 가정이 저절로 성립한다.
- **"초등함수가 아니다"는 모든 작은 영역·구간에서의 말이다.** 영역은 비어 있지 않은 G, 구간은 **ℝ 의 열린집합인 구간**이다. 실함수의 부정 진술은 "I 위의 초등함수인 원시함수가 없다"이고 I 가 아무리 짧아도 된다.
- 부정 증명의 순서: `elementary-antiderivatives-on-regions` 의 (1)(영역)이나 (4)(실함수)로 K 안의 식을 얻고, `logarithmic-and-exponential-elements` (3)으로 t 가 로그형·지수형이고 새 상수가 없다는 것을 보인 뒤, `logarithmic-derivatives-in-a-transcendental-extension` 으로 내린다.
- **f 가 다항식일 때 f′ 은 언제나 형식적 도함수이다.** 계수만 미분한 것은 f^δ. K[t] 의 원소 p 의 p′ 은 원소의 미분(f^δ(t) + f′(t)t′)이다.
- 실수는 ι 로 ℂ 에 옮긴다. ℝ(z) ⊆ ℂ(z) 로 보는 것은 `new-constants-in-elementary-integrals` 처럼 밝힌 곳뿐이다.
- 열린 라이선스가 아닌 출처(Khovanskii, Singer, Dyckerhoff, Acosta-Humánez–Blázquez-Sanz)의 문장과 예를 옮기지 않는다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 미분, 고계 | $a'$, $\delta(a)$, $a^{(k)}$ | `derivation-of-a-ring`. A′, v′ 은 성분마다(`wronskian-over-a-differential-field`) |
| 계수를 미분한 다항식 | $f^{\delta}$ | 같은 항목. 준동형 σ 로 계수를 옮긴 f^σ 와 자리가 같다 |
| 상수의 환·체 | $\operatorname{Const}(K)$, 흔히 $C$ | `differential-constants` |
| 로그 미분 | $\dfrac{u'}{u}$ | `derivation-of-a-ring` (3). u 는 가역원. 한 덩어리의 기호이고 로그가 있다는 뜻이 아니다 |
| 원소를 붙인 환·체 | $K[t]$, $K(t)$, $K(t_1, \dots, t_n)$ | `derivations-on-a-rational-function-field`. **t 가 초월적이라는 뜻이 아니다.** 초월적이면 "K 위의 t 의 유리함수체" |
| 행렬의 성분을 붙인 체 | $K(F)$ | `picard-vessiot-extension`. F 는 행렬. 성분 n² 개를 붙인다 |
| 기약 다항식에서의 차수 | $\operatorname{ord}_p(f)$, $\operatorname{ord}_\alpha(f)$ | `order-at-an-irreducible-polynomial`. p 는 모닉 기약 다항식, ord_α = ord_{t−α}. **ord_p(0) 은 없다**(∞ 로 두지 않는다) |
| 유리함수의 유수 | $\operatorname{res}_\alpha(f)$ | `rational-functions-with-elementary-form`. 아무 표수 0 체 E 에서 대수로 정한다. 복소해석의 유수는 Res(f, a) |
| 로트슈타인–트레거 종결식 | $R(Y)$ | `rothstein-trager-theorem`. ℜ_{m,m−1}(d, a − Yd′) |
| 유리형 함수의 체, 초등함수의 체 | $\operatorname{Mer}(G)$, $\operatorname{Elem}(G)$ | `field-of-meromorphic-functions`, `elementary-function-on-a-region`. 𝓜(G) 라 쓰지 않는다(σ-대수) |
| 좌표함수와 유리함수의 체 | $z$, $\mathbb{C}(z)$, $\mathbb{C}(z)_G$ | `field-of-meromorphic-functions` (4). Mer(G) 의 부분체. 제한은 f\|_{G₁} |
| 로랑 꼴의 환 | $K[t, t^{-1}]$ | `logarithmic-and-exponential-elements`. t 가 초월적일 때만 |
| 사인 적분 | $\operatorname{Si}(x)$ | `sine-integral-is-not-elementary` (3) |
| 제곱근을 붙인 체, 켤레 | $L = \mathbb{C}(z)(w)$, $w^2 = P$, $\sigma$ | `square-root-field-of-a-polynomial`. P 는 **제곱 인수가 없고** deg P ≥ 1. σ(a + bw) = a − bw. 복소켤레가 아니다 |
| 뒤집은 다항식 | $A^\infty$, $P^\infty$ | `expansions-of-a-square-root-field`. 계수의 차례를 거꾸로 한 것. 거듭제곱이 아니다 |
| 국소 전개, 차수, 유수 | $\varphi$, $\operatorname{ord}_\varphi$, $\operatorname{res}_\varphi$ | 같은 항목. φ 는 (가)–(라)의 네 꼴, 새 변수는 s. **res_φ(x) 는 φ(x)φ(z)′ 의 유수이다**(미분의 비율을 곱한다). ord_φ(f) = e·ord_α(f), e 는 1 이나 2 |
| 무한대의 유수에 관한 가정 | (R) | `integrals-with-a-square-root` 가 정하고 `elliptic-integrals-are-not-elementary` 가 쓴다. **다른 항목에서는 이 글자로 인용하지 않는다** |
| 가역행렬의 좌표환 | $k[X, D^{-1}]$ | `coordinate-ring-of-invertible-matrices`. X 는 n² 개의 부정원의 행렬, D = det X. k[X] 는 여기서 n² 변수의 다항식환 |
| 영점집합, 자리스키 폐포 | $\mathbf{Z}_{GL}(S)$, $\overline{W}$ | 같은 항목. **GL_n(k) 안에서** 잡는다. 거리의 폐포가 아니다 |
| 아이디얼을 큰 체로 늘인 것 | $\mathfrak{a}E$ | 같은 항목 (2). E[X, D⁻¹] 의 아이디얼 |
| 행렬 방정식의 미분환 | $S_A$ | `existence-of-picard-vessiot-extensions`. X′ = AX 인 K[X, D⁻¹] |
| 관계 아이디얼, 해가 생성하는 환 | $I_F$, $K[F, (\det F)^{-1}]$ | `solution-ring-is-simple` |
| 미분 갈루아 군과 그 행렬군 | $\operatorname{Aut}^{\delta}(E/K)$, $\Gamma_F$, $\sigma_g$ | `differential-galois-group`. σ_g(F) = **Fg**(오른쪽에 곱한다). Γ_{Fh} = h⁻¹Γ_F h |
| 부분군의 상 | $H_F$ | `differential-galois-correspondence` |
| 늘인 값매김 | $W$, $\mathfrak{m}_W$, $w$, $e$, $k_W$, $\varepsilon$ | `extension-of-a-discrete-valuation-ring`, `derivations-and-valuations`. w(x) = e·v(x), k_W 는 잉여체, ε : K → k_W |

**항목 안에서만 쓰는 이름**: "F 의 계수로 로그 꼴을 갖는다"(`rational-integration-examples`), n 이 홀수일 때 음수에도 정한 √[n]{a}(`real-elementary-function`), ℓ·E·K₁(`integral-of-x-to-the-x`), ε ∈ {1, −1} 과 h_j(`quadratic-potentials-with-liouvillian-solutions`. 잉여체로 가는 ε 과 다르다), 해공간 W(`wronskian-over-a-differential-field` (5), `picard-vessiot-extension` (4). 값매김환 W 와 다르다), w 는 제곱근·론스키안의 값·값매김·지수함수의 네 뜻으로 항목마다 새로 정한다.

## 용어

- **1단원**: **환의 미분**·**미분환**·**미분체**·**미분 부분환**·**미분 부분체**·**미분 확대체**·**θ 를 따르는 미분**(`derivation-of-a-ring`), **미분 상수**(줄여서 상수), **미분 준동형**·**미분 동형사상**·**미분 아이디얼**(`differential-homomorphism`), **론스키안**·**기본해 행렬**(`wronskian-over-a-differential-field`).
- **2단원**: **분모·분자**(모닉 분모, 서로소), **부분분수 분해**, **p 에서 극이 없다**(0 도 극이 없다), **에르미트 환원**, **유수**, **아크탄젠트**. K[t] 의 원소에 쓰는 차수·기약·서로소·제곱 인수의 말은 `partial-fractions-over-a-field` 의 약속을 가리킨다.
- **3단원**: **z 에서 정칙**(극이 아닌 점), **초등 확대**와 그 **탑**((가) 대수적 (나) 로그 (다) 지수), **G 위의 초등함수**, **초등적인 구성열**·**I 위의 초등함수**(`real-elementary-function`), **아크사인**(같은 항목 (3)). 실함수의 목록에는 대수방정식의 근으로 거듭제곱근만 있고 영역의 것에는 모든 대수적 원소가 있다. |x| 는 ℝ 위의 초등함수이다.
- **4단원**: **로그형 원소**·**지수형 원소**(둘 다 **초월적**이라는 것을 넣은 말), **K(t) 에 새 상수가 없다**, **유리수 위에서 일차독립**, **K 에서 초등적으로 적분된다**(u_i, v, c_i 가 모두 **K 안에** 있어야 한다). 초등 확대에 원시함수가 있다는 것과는 상수체가 같을 때만 같은 말이다.
- **5단원**: **G 의 어떤 영역에서 초등적인 원시함수를 갖는다** / **G 의 어느 영역에서도 갖지 않는다**(`integrals-of-rational-function-times-exponential`. 서로 부정이다). 프레넬 적분·다이로그·오차함수는 이름만 있고 기호를 두지 않았다.
- **6단원**: **P 의 제곱근을 붙인 체**, **켤레**, **국소 전개**(점에서의, 무한대에서의), **제1종 타원적분**(deg P = 3, 4 인 1/√P 의 적분 전체. 르장드르의 꼴만 가리키지 않는다).
- **7단원**: **중심으로 하는 원판**(ℂ 도 넣는다), **피카르–베시오 확대**(체로 정했다. 환이 아니다), **생성하는 기본해 행렬**, **자리스키 닫힌 부분집합·부분군**, **단순 미분환**, **극대 미분 아이디얼**(극대 아이디얼이 아닐 수 있다), **관계 아이디얼**, **미분 갈루아 군**, **중간 미분체**.
- **8단원**: **리우빌 확대**와 그 **탑**(초등 확대보다 넓다: (나) t′ ∈ K, (다) t′/t ∈ K), **K 위에서 0 아닌 리우빌 해를 갖는다**, **무한대의 값매김**(ord_s, s = t⁻¹), **리카티 방정식**(u′ + u² = r 꼴만), **에어리 방정식**(y″ = zy).

## 증명되어 번호로 인용하는 것

1단원(미분환과 미분체): `derivation-of-a-ring`의 (1)–(7) ((2) 곱·거듭제곱·몫 (3) 로그 미분 (4) 다항식환에서 나가는 미분 (5) 대입 (6) 분수환 (7) 미분이 정해지는 범위), `differential-constants`의 (1)–(5) ((2) **상수 위에서 대수적이면 상수**, 표수 0 (3) 확대체의 상수 (4) 미분이나 로그 미분이 같은 두 원소), `derivation-on-a-field-of-fractions`의 (1)–(3), `derivations-on-a-rational-function-field`의 (1)–(5) ((2) **부분체로 바꾸기** (3) 유리함수체가 있고 하나뿐 (4) t_j′ 을 마음대로 정한다 (5) 미분 확대체 안에서), `derivation-on-a-finite-extension`의 (1)–(4) ((1) 하나뿐인 연장 (2) α′ = −m^δ(α)/m′(α) (3) 체의 준동형은 미분과 교환 (4) **갈루아 확대 안에 넣기**), `differential-homomorphism`의 (1)–(5) ((1)(iv) 생성원에서 확인 (3) 몫과 핵 (5) 근기), `wronskian-over-a-differential-field`의 (1)–(6) ((2) 행렬식의 미분 (3) C 위의 일차독립 ⇒ K 위의 일차독립 (4) 기본해 행렬 (5) **Wr = 0 ⇔ 일차종속**, 해공간의 차원 ≤ n), `differential-field-examples`의 (1)–(5) ((1) Const(k(z)) = k (3) 거듭제곱근 (5) z ↦ z + c).

2단원(유리함수의 적분): `partial-fractions-over-a-field`의 (1)–(3) ((3) 서로 다른 일차식), `order-at-an-irreducible-polynomial`의 (1)–(5) ((2) 인수분해 (3) 미분과 차수, **p ∤ p′ 과 p ∣ p′** (4) 로그 미분의 합 (5)(ii)(iii) 상수 계수·t′ = 1, 제곱 인수의 판정. (3)부터 **t′ ∈ K[t]**), `hermite-reduction`의 (1)–(5) ((2) 유일성 (3) 유리함수의 미분일 조건 (4) 분모 (5) 상수를 늘려도 같다), `rational-functions-with-elementary-form`의 (1)–(4) ((1) 유수의 계산 (2) 분해되는 체에서의 식, 끝에 유한한 분해체의 존재 (4) 계수가 작은 체에 있으면 유수도), `rothstein-trager-theorem`의 (1)–(4) ((1) 근은 유수 (3) 더 작은 체에서는 안 된다 (4) 판정), `integrals-of-real-rational-functions`의 (1)–(3) ((1) arctan 의 성질 (3) 실계수 유리함수의 원시함수), `rational-integration-examples`의 (1)–(5) ((3) 1/(z² + 1) 은 ℝ 의 계수로 안 된다).

3단원(초등함수의 체): `field-of-meromorphic-functions`의 (1)–(5) ((1) 체 (2) 미분체, 상수체는 ℂ (3) 제한은 단사 (4) ℂ(z) (5) 유한 개를 한꺼번에 정칙으로), `holomorphic-roots-of-polynomials`의 (1)–(3) ((1)(2) 단순근 (3) **유한 확대를 원판 위로**), `elementary-function-on-a-region`의 (1)–(5) ((1) 미분 부분체 (2) 지수·정칙 로그·근 (4) **밑체를 넓혀도 같다** (5) 탑을 잇고 옮기기), `real-elementary-function`의 (1)–(4) ((2) 닫혀 있는 연산 (3) arcsin (4) 탄젠트·arctan·쌍곡함수), `real-elementary-functions-extend`의 (1)–(3) ((3) **원시함수를 원판으로**), `elementary-function-examples`의 (1)–(4) ((1) |x| (3) ℂ − {0} 에는 z 의 n제곱근이 없다 (4) x^x).

4단원(초등적분에 관한 리우빌 정리): `logarithmic-and-exponential-elements`의 (1)–(3) ((1)(iii), (2)(iii) p ∤ p′. 지수형에서는 p ≠ t (3) **판정**), `rationally-independent-coefficients`의 (1)–(2), `logarithmic-derivatives-in-a-transcendental-extension`의 (1)–(5) ((1) 한 기약 다항식에서 (4) 상수 계수, (ii) h_k = v_k′ + k·bv_k (5) 밑체로 내리기), `averaging-over-a-finite-extension`의 (1)–(2) (**f 와 c_i 가 K 의 원소일 때만**), `liouville-theorem-on-elementary-integrals`의 (1)–(4) ((2) **정리** (3) 원시함수가 있으면 (4) 동치), `elementary-antiderivatives-on-regions`의 (1)–(4) ((1) 영역 (2) 거꾸로 (3) ℂ(z) 는 모두 적분된다 (4) 실함수), `new-constants-in-elementary-integrals`의 (1)–(4) ((1) ℝ(z) 에서는 1/(z² + 1) 이 안 된다 (3) arctan 을 붙인 체 (4) 초월적인 새 상수).

5단원(초등함수로 적분되지 않는 함수): `exponential-of-a-rational-function-is-transcendental`의 (1)–(3) ((2) exp∘g (3) 로그), `integrals-of-rational-function-times-exponential`의 (1)–(6) ((2) **f = a′ + ag′** (4) 극 (5) 다항식의 차수 (6) 실함수), `gaussian-has-no-elementary-antiderivative`의 (1)–(4) ((2) z^m exp(cz²) 은 m 이 홀수일 때만 (4) 표준정규 누적함수), `sums-of-exponentials-with-elementary-integrals`의 (1)–(4) ((2) 항마다 (3) 코사인과 사인 (4) 프레넬 적분), `sine-integral-is-not-elementary`의 (1)–(3), `logarithmic-integral-is-not-elementary`의 (1)–(4) ((1) f/ℓ 은 f = c/z 일 때만 (4) Li), `integral-of-x-to-the-x`의 (1)–(4), `elementary-integration-examples`의 (1)–(4) ((1) R·ℓ 의 판정 (2) 다이로그 (4) 원시함수의 표).

6단원(제곱근이 든 적분): `square-root-field-of-a-polynomial`의 (1)–(7) ((2) 있고 하나뿐 (3) 미분 (4) 켤레 (5) 상수체 ℂ (6) 영역 위에서 (7) 실수 구간에서), `expansions-of-a-square-root-field`의 (1)–(5) ((1) 점마다 있고 작은 공에서 많아야 둘 (2) 차수 (4) 유수 (5) 1/w), `elements-without-poles-are-constant`의 (1)–(2), `integrals-with-a-square-root`의 (1)–(5) ((1) (R)이 성립하는 경우 (2) **Q = b′P + ½bP′** (3) 차수 (4) 영역 (5) 실함수), `elliptic-integrals-are-not-elementary`의 (1)–(5) ((1) deg Q ≤ d − 2 (4) 예 (5) 삼차식은 4a³ + 27b² = 0 일 때만), `square-root-integral-examples`의 (1)–(4) ((2) √(1 + x⁴), √(1 + x³) (3) 타원의 호의 길이 (4) 적분되는 이웃).

7단원(피카르–베시오 확대와 미분 갈루아 군): `linear-equations-on-a-disk`의 (1)–(4) ((2) 기본해 행렬 (3) 작은 원판에서 큰 원판으로 (4) n계), `picard-vessiot-extension`의 (1)–(4) ((2) 기본해 행렬은 Fg (3) 중간 미분체 위에서도 (4) n계 방정식), `picard-vessiot-extension-from-solutions`의 (1)–(3) (**ℂ(z) 위.** (2) Mer(B) 안에 만든다 (3) 존재), `coordinate-ring-of-invertible-matrices`의 (1)–(6) ((1) 대입 (2) 계수를 늘이기 (5) 닫힌 부분집합, (iv) 폐포 (6) 영점정리), `simple-differential-ring`의 (1)–(4) ((1) 정역 (3) 상수가 늘지 않는다 (4) 극대 미분 아이디얼), `existence-of-picard-vessiot-extensions`의 (1)–(4) ((4) 존재), `solution-ring-is-simple`의 (1)–(4) ((3) 단순성 (4) **유일성**), `differential-galois-group`의 (1)–(5) ((1) Γ_F ≅ Aut^δ (2) 자리스키 닫힘 (4) C = ℂ 이면 닫힌 행렬군 (5) 대각합 0 이면 행렬식 1), `fixed-field-of-the-differential-galois-group`의 (1)–(4) ((3) 고정체는 K (4) **대수적 ⇔ 궤도가 유한**), `differential-galois-correspondence`의 (1)–(3) ((2) 닫히지 않은 부분군 (3) 유한 확대 ⇔ 유한 지표), `normal-subgroups-in-differential-galois-theory`의 (1)–(3) ((2) 연장은 정규가 아니어도 된다. L 이 피카르–베시오 확대라는 말은 하지 않는다), `differential-galois-group-examples`의 (1)–(5) ((1) y′ = ay (2) y′ = (α/z)y (3) 원시함수 (4) 사인과 코사인 (5) 중간 미분체).

8단원(리우빌 해와 에어리 방정식): `liouvillian-extension`의 (1)–(4) ((3) 초등 확대는 리우빌 확대 (4) y′ = ay + b), `extension-of-a-discrete-valuation-ring`의 (1)–(4) (표수 0. (1) B 는 유한생성 (2) W (3) e (4) 잉여체), `derivations-and-valuations`의 (1)–(3) (t′ = a 이거나 t′ = at), `rosenlicht-theorem-on-liouvillian-solutions`의 (1)–(2) (uⁿ = Q(u, u′, …), **deg Q < n**), `riccati-equation-and-liouvillian-solutions`의 (1)–(4) ((2) 리우빌 해 ⇔ 유한 확대 안의 리카티 해 (3) Mer(ℂ) 의 대수적 원소는 유리함수 (4) 계수가 다항식이면 ℂ(z) 안의 해), `airy-equation-has-no-liouvillian-solutions`의 (1)–(3) (y″ = ry, **r 의 차수가 홀수**), `quadratic-potentials-with-liouvillian-solutions`의 (1)–(2) (y″ = (z² + c)y 는 c 가 홀수인 정수일 때만), `airy-differential-galois-group`의 (1)–(4) ((1) **자리스키 닫힌 부분군의 리 대수**: 복소 부분공간, {O} ⇔ 유한군 (2) Γ_F = SL₂(ℂ) (3)(4) y, y′ 의 대수적 독립).

## 이름과 기호의 겹침

- **초등**: 이 강의의 초등 확대·초등함수는 모형론의 초등 부분구조·초등 사슬·초등 동치(`model-theory-intro.md`)와 관계없다.
- **미분**이 여럿이다: 환의 미분(여기), 리 대수의 미분 Der(L)(`derivation-of-a-lie-algebra`), 사상의 미분 d_pf·Df(p), 미분형식의 외미분 d. "미분 아이디얼"·"미분 준동형"은 여기의 것뿐이다. 미분형식의 말은 이 강의에 없고, 유수에 곱하는 φ(z)′ 은 함수이다.
- **기본해 행렬**이 셋이다: 실변수의 `fundamental-matrix`(시각마다의 행렬), 미분체 안의 `wronskian-over-a-differential-field`(원소로 된 행렬), 원판 위의 `linear-equations-on-a-disk` (2)(F(a) = I_n 으로 정한 것). 실변수의 론스키안은 `wronskian` 이다. 거기서는 점에서의 값이 0 인 것과 일차종속을 가르고, 여기서는 체의 원소 Wr 이 0 인지만 본다.
- **리우빌**: 초등적분에 관한 리우빌 정리는 줄여 쓰지 않는다. "리우빌 정리"는 `liouville-theorem`(유계인 정함수)이다. 조화함수의 리우빌 정리, 리우빌 수, 리우빌 공식(`liouville-formula`), 스투름–리우빌과도 다르다. 리우빌 확대·리우빌 해는 여기의 것이다.
- **로젠리히트의 보조정리**는 `logarithmic-derivatives-in-a-transcendental-extension`, **로젠리히트의 정리**는 `rosenlicht-theorem-on-liouvillian-solutions` 이다.
- **사인 적분**은 Si 이다. 푸리에 계수를 주는 코사인·사인을 곱한 적분, 사인 급수와 다르다. **로그 적분** Li 는 `logarithmic-integral` 의 것을 그대로 쓴다.
- **에르미트**: 에르미트 환원(여기), 에르미트 보간(`hermite-interpolation`), 에르미트 합(`hermite-sum`), 에르미트 행렬. `quadratic-potentials-with-liouvillian-solutions` 의 h 는 ε = −1 이면 에르미트 다항식의 상수배이다(이 이름은 해설에만 있고 정의한 것이 아니다).
- 특수함수 입문(`special-functions-intro.md`)과 겹치는 것: 에어리 방정식은 같은 식 y″ = zy 이고, 해 Ai 의 정의와 적분 표시는 그 강의의 `airy-function` 에 있다. 제1종 완전 타원적분 K(k)(`hypergeometric-series-examples`)의 변수는 모듈러스 k 이다.
- **차수**: ord_p(다항식 p), ord_φ, 다항식의 deg, 확대의 [L : K]. 정수론의 ord_n 은 위수이고 모듈러 형식의 ord_∞·ord_z 는 또 다른 차수이다.
- **유리함수체**: K(t)(추상적인 원소), Frac K[X](`hilbert-seventeenth-problem`), 다양체의 k(V)(`function-field-of-an-affine-variety`). 별칭이 겹치므로 링크할 때 id 를 확인한다. 별칭 "부분분수"도 `generating-function-of-linear-recurrence` 와 겹친다.
- **닫힌 부분군**: 자리스키 닫힌 부분군은 다항식의 영점이고 닫힌 행렬군(`closed-matrix-group`)은 GL_n(F) 의 거리의 말이다. C = ℂ 이면 앞의 것이 뒤의 것이다. 거꾸로는 아니다. 𝐙_GL 은 kⁿ 의 𝐙 와 달리 GL_n(k) 안에서 잡는다.
- **분기 지수**: 여기의 e 는 이산 값매김환 하나를 늘릴 때의 것이고 수체의 e_P(`primes-above-a-rational-prime`)는 소수 p 의 것이다. 국소 전개의 e 도 1 이나 2 로 따로 정했다.
- **Γ**: Γ_F 의 아래첨자는 기본해 행렬이다. 그래프의 이웃 Γ_G(v), 사상의 그래프 Γ_φ, 경로열 Γ, 감마함수와 다르다. σ_g 도 약수의 합 σ_r 와 다르다.
- **단순 미분환**은 미분 아이디얼이 둘뿐인 가환환이고, 비가환환의 단순환(양쪽 아이디얼)과 다르다. 체일 필요가 없다.
- **중간 미분체**와 갈루아 이론의 중간체, **미분 갈루아 대응**과 `fundamental-theorem-of-galois-theory`: 앞의 것은 **자리스키 닫힌** 부분군만 대응한다. Aut^δ(E/K) 는 Aut(E/K) 의 부분군이다.

## 새로 있는 도구

- 아크탄젠트 `integrals-of-real-rational-functions` (1), 아크사인 `real-elementary-function` (3), 아무 체 위의 부분분수 `partial-fractions-over-a-field`, 계수가 정칙인 다항식의 정칙인 근 `holomorphic-roots-of-polynomials`, 원판과 ℂ 위의 복소 선형 방정식 `linear-equations-on-a-disk`, GL_n 의 좌표환과 영점정리 `coordinate-ring-of-invertible-matrices`, 이산 값매김환을 유한 확대로 늘이기(표수 0) `extension-of-a-discrete-valuation-ring`, 자리스키 닫힌 복소 행렬군의 리 대수 `airy-differential-galois-group` (1).

## 다루지 않은 것

- 리–콜친 정리와 항등원 성분이 가해인 것으로 하는 리우빌 해의 판정, 코바시치 알고리즘, 리시 알고리즘의 일반 단계, x^p(1 + x^q)^r 에 관한 체비쇼프의 정리, 펠 방정식에서 나오는 아벨 적분, (R)이 성립하지 않는 제곱근 적분의 일반 판정, 변수가 여럿인 미분체, 미분 갈루아 이론의 역문제, 상수체가 대수적으로 닫히지 않은 피카르–베시오 이론, 표수가 소수인 미분체의 이론.
- 7단원 (3)은 정규부분군의 고정체 L 이 다시 피카르–베시오 확대인지 말하지 않는다. `quadratic-potentials-with-liouvillian-solutions` 도 두 해가 모두 초등함수인지 말하지 않는다.
