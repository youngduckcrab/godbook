# 표기와 약속: 비가환환과 반단순 대수 입문

강의 `noncommutative-algebra-intro` 의 것만 모은 파일이다. 모든 강의에 통하는 약속은 [공통 문서](../conventions.md)에 있다. 항목은 모두 ring-theory 폴더에 있다. 가환환과 그 가군은 `commutative-algebra-intro.md`, 가군의 텐서곱과 텐서 대수는 `modules-2.md`, 이차형식과 힐베르트 기호는 `quadratic-forms-and-hasse-minkowski.md`, 사원수 𝐇 는 `matrix-groups-and-lie-algebras.md` 를 따른다.

## 강의 전체에서 지킨 것

- 받아들이는 사실을 새로 두지 않았고 선택(가산·의존 선택 포함)을 쓰지 않았다.
- **환은 단위원을 갖고 1 ≠ 0** 이다. 곱셈은 가환이 아니어도 된다. "1 을 1 로 보내는"은 환 준동형마다 적는다. k-대수 준동형은 늘 1 을 1 로 보낸다. 몫환은 진아이디얼로만 만들고, 영가군의 자기준동형환은 정의하지 않는다.
- **가군은 왼쪽 가군**이다. 오른쪽 R-가군은 왼쪽 R^op-가군이다(`left-module`). 가환환이면 기존의 가군, 직합, 행렬환, 조성열과 같다는 것을 각 항목의 진술에 적었다.
- **합성 φψ = φ ∘ ψ 는 ψ 를 먼저 적용한다.** 그래서 End_R(R) 은 R 이 아니라 **R^op** 와 동형이고(`endomorphism-ring-of-a-left-module` (2)), 아르틴–웨더번의 나눗셈환은 **D_i = End_R(S_i)^op** 이다(`artin-wedderburn-theorem` (2)). ^op 를 빠뜨리지 않는다. 이중 중심화에서 B 의 성분은 D_i^op 이다(`double-centralizer-theorem-for-semisimple-subalgebras` (1)).
- **반단순가군은 단순 부분가군 유한 개의 합**이다(`semisimple-module`). 보통의 정의보다 좁다. 영가군은 반단순가군이고, 체 위의 벡터공간은 유한차원일 때만 반단순가군이다((5)). 반단순환 위에서도 "모든 가군"이 아니라 **유한생성** 가군이 반단순가군이다(`semisimple-ring` (1)(4)).
- **제이컵슨 근기는 원소로 정한다**: 모든 r 에서 1 − rx 가 왼쪽 역원을 갖는 x 전체(`jacobson-radical`). 극대 왼쪽 아이디얼의 교집합이라는 것은 왼쪽 가군 R 이 극대 조건(`radical-and-simple-modules` (3)(ii))이나 극소 조건(`rings-with-the-minimal-condition` (4)(iii))을 가질 때만 쓴다. 가정이 없으면 J ⊆ L 까지이다(`radical-and-simple-modules` (2)).
- **극소 조건만으로 유한 길이라고 쓰지 않는다.** 극소 조건에서는 근기가 멱영이고 R/J 가 반단순환이라는 것까지이고(`rings-with-the-minimal-condition` (1)(2)), 유한 길이는 필요충분조건으로만 적었다((5)). 나머지는 왼쪽 유한 길이인 환에서 말한다(`left-finite-length-rings`). "아르틴 환"은 별칭에만 있다.
- **k-대수**는 `tensor-algebra` 의 뜻이다. k 가 체이면 k ⊆ Z(A) 로 보고, 부분대수는 1 을 품는다(`center-and-opposite-ring` (6)). 유한차원인지는 그때마다 적는다. 중심 단순 대수는 정의에 유한차원이 들어 있다.
- 8단원의 바탕 체는 표수가 2 가 아니다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 중심화, 중심, 반대환 | $C_R(S)$, $Z(R)$, $R^{\mathrm{op}}$ | `center-and-opposite-ring`. 군의 C_G(a), Z(G), 리 대수의 C_L(S), Z(L) 과 이름이 같다. "환 R 의"라고 적는다 |
| 멱등원이 주는 환 | $eRe$ | 같은 항목 (4). 단위원은 1 이 아니라 e. e ≠ 0 일 때만 환 |
| 대입, 최소다항식, 생성한 부분대수 | $f(a)$, $m_a$, $k[a]$, $L_a$ | `minimal-polynomial-in-a-finite-dimensional-algebra`. L_a 는 왼쪽 곱하기. 행렬과 대수적 원소의 m_a 와 같다((2)(iv)) |
| 행렬환, 행렬단위 | $M_{n \times n}(R)$, $E_{i,j}$, $e_{i,j}$ | `matrix-ring-over-a-ring`. e_{i,j} 는 아무 환 S 안의 행렬단위. 전치는 반대환으로 간다((5)) |
| 소멸 아이디얼, 아이디얼과 부분가군의 곱 | $\operatorname{Ann}_R(M)$, $LN$, $L^n$ | `left-module` (7)(9). Ann_R(x) 는 왼쪽, Ann_R(M) 은 양쪽 아이디얼 |
| 준동형 전체, 자기준동형환 | $\operatorname{ModHom}_R(M, M')$, $\operatorname{End}_R(M)$ | `homomorphism-of-left-modules`, `endomorphism-ring-of-a-left-module`. R 이 비가환이면 ModHom_R 은 Z(R)-가군으로만 본다(`homomorphism-of-left-modules` (8)(i)(iii)) |
| 길이, 중복도 | $\operatorname{len}_R M$, $[M : S]$ | `composition-series-of-a-left-module` (2). S 는 단순가군 |
| 나눗셈환 위의 차원 | $\dim_D V$ | `modules-over-a-division-ring` (1)(ii). 유한생성일 때만 |
| 등형 성분 | $M_S$ | `isotypic-components`. M 은 반단순가군 |
| R 의 원소를 곱하는 함수 | $\lambda : R \to \operatorname{End}_E(M)$ | `density-theorem`. E = End_R(M) |
| 열의 가군 | $D^n$, $xd$ | `matrix-rings-over-division-rings`. 행렬은 왼쪽에서, 스칼라 d 는 오른쪽에서 곱한다 |
| 직곱의 중심 멱등원 | $c_i$ | `direct-sum-of-left-modules` (5)(i), `ideals-and-center-of-a-semisimple-ring`. i번째 성분만 1 |
| 제이컵슨 근기 | $\operatorname{Jac}(R)$, $J$ | `jacobson-radical`. J 는 항목마다 다시 정한다 |
| 대각합 형식 | $T(x, y)$, $A^{\perp}$, $\delta(a_1, \dots, a_n)$ | `trace-form-criterion`. T(x, y) = tr L_{xy}. 항목 안에서만 |
| 위삼각행렬의 대수 | $\mathcal{T}_n$, $\mathcal{N}_n$ | `jacobson-radical-examples` (1). 항목 안에서만. 𝒩_n 은 대각성분이 모두 0 인 것 |
| 군대수, 증강 사상, 증강 아이디얼 | $k[G]$, $\varepsilon$, $I_G$, $N$ | `group-algebra` (6). G 는 **유한군**. N 은 G 의 원소 전체의 합. e_g 를 g 로 줄인다 |
| 류합, 중심의 멱등원 | $z_C$, $e_\chi$ | `center-of-a-group-algebra`. e_χ 는 k = ℂ 에서만 |
| 대수의 텐서곱 | $A \otimes_k B$, $j_A$, $j_B$ | `tensor-product-of-algebras`. 부분공간의 X ⊗_k Y 도 A ⊗_k B 안의 것으로 본다 |
| 스칼라 확대 | $A_K$, $X_K$, $\theta_K$ | `base-change-of-an-algebra`. K ⊗_k A 이고 K 가 **왼쪽 자리**. **η : k → K 에도 달려 있다** |
| 구조상수 | $c_{i,j,l}$ | 같은 항목. 기저에 달려 있다 |
| 두 쪽에서 곱하기 | $\Lambda_A$ | `enveloping-algebra-criterion`. Λ_A(a ⊗ b)(x) = axb |
| 중심 단순 대수의 차수 | $\deg A$ | `splitting-by-a-finite-extension` (2). dim_k A = (deg A)² |
| 축소 대각합, 축소 노름 | $\operatorname{trd}$, $\operatorname{nrd}$ | `reduced-trace-and-norm` 에서는 **K 의 원소**, `conjugation-and-reduced-norm` 에서는 **k 의 원소**. 아래 "겹치는 이름" |
| k-대수의 자기동형 | $\operatorname{Aut}_k(A)$ | `skolem-noether-theorem` |
| 브라우어 동치, 류, 군 | $A \sim B$, $[A]$, $\operatorname{Br}(k)$ | `brauer-group`. Br(k) 는 kⁿ 위의 곱셈의 집합 𝒞(k) 의 몫집합이므로 집합이다. 𝒞_n(k), k^n_μ 는 그 항목 안에서만. 항등원은 1 = [k] |
| 브라우어 군의 준동형 | $\operatorname{Br}(\eta)$ | `base-change-and-splitting` (1) |
| 사원수 대수 | $\operatorname{Quat}_k(a, b)$ | `quaternion-algebra`. 기저는 1, i, j, **l**(= ij). k 는 체의 이름이므로 넷째를 k 로 쓰지 않는다 |
| 켤레, 순사원수 전체 | $\overline{q}$, $Q_0$ | `conjugation-and-reduced-norm` |
| 분기하는 곳 | $\operatorname{Ram}(a, b)$ | `quaternion-algebras-over-the-rational-numbers`. 원소는 체 ℝ, ℚ_p 이고 소수가 아니다 |

## 용어

| 단원 | 말 | 비고 |
|---|---|---|
| 1 | 왼쪽·오른쪽·**양쪽 아이디얼**, 멱등원, 나눗셈환, **나눗셈대수**, 왼쪽 역원·오른쪽 역원 | 나눗셈대수는 유한차원이 아니어도 된다(`division-ring`). 체도 나눗셈환이다 |
| 2 | **단순가군**, 조성열, 극대 조건·극소 조건, 극대 왼쪽 아이디얼, **여가군**, S-등형 성분, M 에 **나오는 단순가군** | 단순가군은 붙여 쓴다(가환대수 입문은 "단순 가군"). 나오는 단순가군은 `isotypic-components` (1)(ii) |
| 3 | 극소 왼쪽 아이디얼, **반단순환**, 반단순 대수, **단순환**, 단순 대수, 극대 양쪽 아이디얼 | 단순환은 양쪽 아이디얼이 둘뿐인 것이고, 정의에 반단순환이라는 조건이 없다. 나눗셈환 위의 행렬환이 되는 조건은 `simple-ring` (1) |
| 4 | 근기, 멱영인 원소, **멱영** 아이디얼, 대각합 형식 | 이 단원에서 근기는 제이컵슨 근기. 아이디얼의 멱영은 원소마다의 멱영이 아니라 n개의 곱이 모두 0 이라는 조건이고, 극소 조건에서는 둘이 같다(`rings-with-the-minimal-condition` (1)(ii)) |
| 5 | 군대수, **자명 가군**, 증강 사상, 증강 아이디얼, 류합 | "군환"이라 하지 않는다 |
| 6 | 스칼라 확대, **중심 단순 대수**, **중심 나눗셈대수**, K 와 η 가 A 를 **분해한다**, A 가 k 위에서 **분해되었다**, 차수 | "분해하는 체"라 한다. 표현이나 다항식의 분해와 다른 말이다 |
| 7 | 내부자기동형, A 에서 켤레, A 의 **미분**, A 의 **부분체**, **극대 부분체**, 브라우어 류 | 부분체는 k 를 품는 것만. 극대 부분체는 나눗셈대수에서만 정했다(`maximal-subfields` (3)) |
| 8 | 사원수 대수, 순사원수, **노름 형식**, 곳, 분기하는 곳 | 사원수 대수는 M_{2×2}(k) 도 넣는다. 나눗셈환이라는 뜻이 아니다 |

## 다른 강의와 겹치는 이름과 기호

- **반단순**: 리 대수와 근계의 반단순은 리 대수의 말로, 가해 아이디얼로 정한다. 여기서는 "반단순가군", "반단순환", "반단순 대수"라고 온전히 적는다.
- **근기**: Jac(R) 은 아이디얼의 근기 rad I(`radical-of-an-ideal`), 리 대수의 Rad L(`radical-of-a-lie-algebra`)과 다르다. 가환인 유한차원 대수에서는 Jac(A) 가 멱영인 원소 전체이다(`radical-of-a-finite-dimensional-algebra` (5)(i)).
- **멱영**: 군, 리 대수, 선형사상의 멱영과 따로 정한 말이다.
- **대각합 형식**: 여기의 것은 A 자신에 왼쪽으로 곱하는 사상의 대각합이다. 리 대수의 b_σ(`invariant-forms-and-the-killing-form`)는 표현의 것, 유한체의 것(`trace-form-of-a-finite-field`)은 확대체의 것이다. 축소 대각합 trd 로 만든 형식도 아니다(tr L_a 는 d·trd(a) 에 해당한다. `reduced-trace-and-norm` (4)).
- **[M : S]** 는 단순가군의 중복도이다. 체의 차수 [E : F], 부분군의 지표 [G : H] 와 모양만 같다. 표현론은 같은 수를 "기약 성분의 개수"라 부른다. 근이나 영점의 중복도와도 다르다.
- **deg A** 는 대수의 차수이다. 다항식의 차수 deg f, 꼭짓점의 차수 deg_G(v)와 대상으로 구별한다. [K : k] 는 체의 차수이고 deg_K 는 없으므로 K 위의 차수이면 말로 적는다(`maximal-subfields` (1)(i)).
- **trd, nrd 의 값이 사는 곳**: 6단원에서는 분해하는 체 K 와 η 를 정해 두고 K 의 원소로 정했고, k 에서 온다는 것은 일반의 A 에서는 말하지 않는다. 8단원의 사원수 대수에서는 좌표로 정한 k 의 원소이다. 둘의 관계는 trd_K(q) = η(trd(q)), nrd_K(q) = η(nrd(q)) 이다(`conjugation-and-reduced-norm` (6)). nrd 를 이차형식으로 쓰는 것은 8단원의 것이다.
- **사원수**: 𝐇(`quaternion`)는 복소 행렬의 집합이고 ℝ 위의 사원수 대수 하나이다(`quaternion-algebra` (5)(i)). 켤레는 𝐇 에서 q*, 사원수 대수에서 q̄ 이고 nrd(q) = |q|² 이다(`conjugation-and-reduced-norm` (5)(ii)). **순사원수** Q_0 은 𝐇 의 **순허수 사원수** 𝐇_0 과 𝐇 에서 같은 집합이다. 사원수군 Q_8 의 Q 와 사원수 대수의 이름 Q 를 섞지 않는다.
- **분기하는 곳**: 사원수 대수가 ℝ 이나 ℚ_p 로 스칼라 확대해도 나눗셈환인 곳이다. 수체에서 소수가 분기한다는 것(`ramified-primes-and-discriminant`)과 다른 뜻이다. **곳**은 `locally-isotropic-everywhere` 의 것과 같다.
- **마슈케 정리**: `maschke-theorem` 은 ℂ 위의 표현, `maschke-theorem-for-group-algebras` 는 아무 체 위의 군대수. **슈어 보조정리**: `schur-lemma` 는 표현, 여기의 것은 `simple-left-module` (3). **나카야마 보조정리**: `nakayama-lemma` 는 가환환, 여기의 것은 `radical-and-simple-modules` (4).
- **번사이드 정리**: 여기의 것은 `burnside-theorem-on-matrix-algebras`(행렬대수). 번사이드 보조정리·기저 정리·p^a q^b 정리와 다르므로 온전한 이름으로 부른다. **밀도 정리**: 에르고딕 이론의 항목이 말하는 르베그 밀도 정리와 다르다.
- **이중 중심화**: `double-centralizer-theorem-for-semisimple-subalgebras` 는 L(V, V) 안의 반단순 부분대수, `centralizer-theorem` (2)는 중심 단순 대수 안의 단순 부분대수에 관한 것이다. 어느 쪽인지 적는다.
- **내부자기동형**: 군의 c_g(`automorphism-group-of-a-group`)와 같은 꼴이지만 여기서는 가역원 u 로 만드는 k-대수의 동형사상이다. **미분**은 `derivation-of-a-lie-algebra` 와 등식의 꼴이 같고 곱이 다르다.
- **스칼라 확대** A_K 는 `extension-of-scalars` 의 K ⊗_k A 에 곱셈을 준 것이다. A_K, X_K 꼴의 첨자는 다른 분야에서 다른 뜻으로 쓴다. **대수의 텐서곱**은 둘 다 가환이면 `tensor-product-of-commutative-algebras` 와 같다.
- **글자만 같은 것**: I_G(그래프 이론 2 의 고립된 꼭짓점의 집합), N(노름), M_S(가환대수 입문의 M_P, 게임이론 입문의 M_P), λ(부호 이론의 λ_n, 분수환의 λ_S), k[G] 와 k[X], k[a].
- 군 코호몰로지 입문(`group-cohomology-intro.md`)과 겹치는 것: I_GA(`invariants-and-norm-map`)는 가군의 부분군이고 여기의 증강 아이디얼 I_G 와는 그 항목의 (7)이 잇는다. 그 강의의 노름 Nm_G 는 군의 원소에 걸친 합(곱 표기에서는 곱)이고 축소 노름이 아니다. 확대의 류 [E] 는 H² 의 원소이고 브라우어 군의 류 [A] 와 글자만 같다. **교차곱**·**순환 대수**(`cyclic-algebras` (4)가 사원수 대수와 잇는다)와 Ker Br(η) 는 그 강의에 있다. 번사이드의 이름이 붙은 정리가 하나 더 있다(`burnside-normal-p-complement-theorem`).
- 미분체와 초등함수로 적분하기(`differential-fields-and-elementary-integration.md`)와 겹치는 것: **단순 미분환**(`simple-differential-ring`)은 미분 아이디얼이 {0} 과 전체뿐인 가환환이고 여기의 단순환과 다르다. **환의 미분**(`derivation-of-a-ring`)은 가환환에서만 정했다.
- 퀴버의 표현론 입문(`quiver-representations-intro.md`)과 겹치는 것: [M : S] 는 단순가군이 **조성열**에 나타나는 횟수이고, 그 강의의 mult_X(M)(`krull-schmidt-theorem`)은 직기약가군이 **직합**에 나타나는 횟수이다. M 이 반단순일 때가 아니면 mult_S(M) < [M : S] 일 수 있다.
- **대수적 위상수학**(`algebraic-topology.md`)의 **교차곱** a × b(코호몰로지류)와 **호몰로지 교차곱**은 교차곱 대수(`crossed-product-algebra`)와 관계없다.

## 번호로 인용할 만한 사실

1단원
- `division-ring`: (2)(ii) 왼쪽 역원만 있어도 나눗셈환, (3)(ii) 중심화는 나눗셈환이고 중심은 체, (4) 영인자가 없는 유한차원 대수, (6) 한쪽 아이디얼로 판정.
- `minimal-polynomial-in-a-finite-dimensional-algebra`: (3) k[a] 의 기저와 k[X]/(m_a), (4) 가역원의 판정과 a⁻¹ ∈ k[a], (5)(ii) 닫힌 체 위의 유한차원 나눗셈대수는 k 뿐.
- `matrix-ring-over-a-ring`: (3) 중심, (4)(ii) 양쪽 아이디얼, (7) 행렬단위로 행렬환 알아보기.
- `left-module` (10) 대수 위의 가군과 벡터공간. `homomorphism-of-left-modules` (3)–(5) 동형 정리와 대응. `direct-sum-of-left-modules` (4) 환의 분해와 멱등원, (5) 직곱 위의 가군.
- `endomorphism-ring-of-a-left-module`: (2) End_R(R), (3) End_R(Re), (4)(ii) End_R(Mⁿ), (5) 서로 준동형이 없는 직합.

2단원
- `composition-series-of-a-left-module`: (2) 조르당–횔더, (3) 더해진다, (4)(i) 유한 길이 ⇔ 두 조건, (5) 유한차원이면 유한 길이.
- `simple-left-module`: (2) R/L 꼴과 종류의 유한성, (3) 슈어 보조정리, (4)(iii) 닫힌 체 위에서 스칼라뿐.
- `modules-over-a-division-ring`: (1)(2) 기저와 차원, (4) 차원의 곱, (5) 유한 나눗셈환의 원소의 개수.
- `semisimple-module`: (1) 조각 고르기, (2) 같은 조건 넷, (3) 물려받기. `isotypic-components`: (1) 등형 분해, (3) 자기준동형환.
- `density-theorem`: (1) 유한 개의 원소에서, (3) 유한생성이면 전사. `burnside-theorem-on-matrix-algebras`: (1) 번사이드, (2)(ii) 차원의 제곱의 합 ≤ dim A.

3단원
- `semisimple-ring`: (1) 같은 조건, (2) 단순가군의 종류, (3) 몫환과 직곱. `matrix-rings-over-division-rings`: (1) 단순가군은 Dⁿ 하나, (2) End_R(Dⁿ) ≅ D^op, (6) n 과 D 를 되찾기.
- `artin-wedderburn-theorem`: (1) 정리, (2) n_i 와 D_i, (3) 체 위의 대수, (4) 가환이면 체의 직곱. `uniqueness-in-artin-wedderburn`: (2) 유일성, (3) 좌우 대칭.
- `simple-ring`: (1) 행렬환이 될 조건, (3) 유한차원 단순 대수, (4) 중심은 체, 준동형은 단사. `ideals-and-center-of-a-semisimple-ring`: (1) 양쪽 아이디얼, (3) 나머지 정리, (4) 닫힌 체.
- `double-centralizer-theorem-for-semisimple-subalgebras`: (1)–(3), (4) V ≅ ⊕ W_i ⊗ S_i.

4단원
- `jacobson-radical`: (1) 양쪽 아이디얼, (2)(iii) 좌우 대칭, (3) 1 − ab 와 1 − ba, (4) 모든 원소가 멱영인 한쪽 아이디얼. `radical-of-quotients-and-matrix-rings`: (1)(ii) R/I, (3) 직곱, (4) 행렬환, (5) eRe.
- `radical-and-simple-modules` (4) 나카야마. `rings-with-the-minimal-condition`: (1)(i) 멱영, (2) R/J, (3) 반단순 ⇔ J = {0}. `left-finite-length-rings`: (3) R/J 의 모양, (4) 멱등원 들어올리기(유한 길이를 가정하지 않는다), (5) xy = 1 이면 yx = 1.
- `radical-of-a-finite-dimensional-algebra`: (1) 가장 큰 멱영 양쪽 아이디얼, (3) 반단순 대수의 판정, (4) 차원의 등식. `trace-form-criterion`: (1)(iii) 아무 체에서 충분조건, (2) 표수 0 에서 필요충분, (4) 양의 표수의 반례.

5단원
- `group-algebra`: (2) 보편 성질, (3) 가군과 표현, (4) 반대환. `maschke-theorem-for-group-algebras`: (1) 반단순일 조건, (2)(ii) 평균. `center-of-a-group-algebra`: (1) 류합의 기저, (2) 단순가군의 수, (3) ℂ[G] 의 분해, (4) e_χ. `group-algebra-of-a-p-group`: (2) 단순가군은 자명 가군뿐, (3) 근기. `group-algebra-examples`: (1) ℚ 위의 순환군, (2) S_3, (3) Q_8, (4) D_4.
- `wedderburn-little-theorem` (1). `frobenius-theorem-on-real-division-algebras` (2)(가정은 "대수적"이고 유한차원은 결론에 있다). `finite-and-real-semisimple-algebras`: (1) 유한 반단순환, (4) 실 반단순 대수.

6단원
- `tensor-product-of-algebras`: (3) 보편 성질, (5) 행렬대수, (6) 안에서 알아보기, (7) 중심화와 중심. `base-change-of-an-algebra`: (1)(i) 기저와 구조상수, (4) 중심화, (6) 반단순성(**표수 0 에서만**).
- `central-simple-algebra`: (1) 모양, (3) 텐서곱의 양쪽 아이디얼, (4) 텐서곱과 스칼라 확대. `enveloping-algebra-criterion`: (1) A ⊗ A^op, (2) 스칼라 확대로 판정.
- `splitting-by-a-finite-extension`: (1) 유한 확대의 존재, (2) 차수, (4) 나눗셈대수로 줄이기. `reduced-trace-and-norm`: (2) 계산, (3) 가역원, (4) L_a 와의 관계.

7단원
- `skolem-noether-theorem`: (1) 정리(B 는 유한차원이 아니어도 된다), (2) 자기동형, (4) 켤레인 원소, (5) 미분. `centralizer-theorem`: (1) 차원의 곱, (2) 이중 중심화, (4) A ≅ B ⊗ C.
- `maximal-subfields`: (1)(i) [K : k] 는 deg A 를 나눈다, (2) 분해, (3) 극대 부분체. `brauer-group`: (3) 군, (4) 류를 읽는 법, (5) 제곱이 1.
- `base-change-and-splitting`: (1) Br(η), (3) 유한 확대가 분해할 조건, (4) 차수의 제한. `brauer-group-examples`: (1) 닫힌 체, (2) 유한체, (3) ℝ. `subalgebras-of-matrix-algebras`: (1)(i) s 가 n 을 나눈다, (2) d² 의 조건.

8단원
- `quaternion-algebra`: (2) 보편 성질, (4) 같은 대수, (5)(ii) 스칼라 확대. `conjugation-and-reduced-norm`: (1)(2) 계산, (3) 기저에 무관, (4) 노름 형식.
- `splitting-criterion-for-quaternion-algebras` (1) 판정 여섯. `isomorphism-of-quaternion-algebras` (1) 노름 형식의 동치. `central-simple-algebras-of-dimension-four` (1) 4차원은 모두 사원수 대수. `tensor-product-of-quaternion-algebras`: (1) 한 계수가 같을 때, (3) 브라우어 군에서.
- `quaternion-algebras-over-local-fields`: (2)(iii) 나눗셈환은 정확히 하나, (4) 비등방인 4변수 형식. `quaternion-algebras-over-the-rational-numbers`: (1) 짝수 개, (2) 분류, (4) 모든 짝수 개의 집합.

## 다루지 않은 것

- 무한히 많은 단순가군의 직합, 가군의 사영성과 단사성.
- 극소 조건만으로 유한 길이가 된다는 것. 유한차원이 아닌 중심 단순 대수.
- 표수가 2 인 체 위의 사원수 대수, 사원수 대수 안의 정수환(극대 order).
- ℚ_p 와 ℚ 의 브라우어 군 전체. ℚ_p 에서는 사원수 대수의 류 전체만(`quaternion-algebras-over-local-fields` (2)(v)), ℚ 에서는 사원수 대수의 분류만 있다.
- k[G] ⊗_k k[H] 와 직곱의 군대수의 동형. 양의 표수에서 스칼라 확대가 반단순성을 지키는지.
