---
title: 다항식의 판별식
title_en: Discriminant of a Polynomial
aliases: [판별식, 모닉 다항식의 판별식, discriminant, polynomial discriminant]
kind: definition
field: ring-theory
msc: ["12D05", "13P15"]
level: undergrad
proof: full
summary: 모닉 다항식의 판별식을 그 다항식과 형식적 도함수의 종결식에 부호를 붙인 것으로 정의한다. 근이 모두 있는 곳에서는 근의 차를 모두 곱해 제곱한 값이고, 체 위에서는 중근이 있을 때 0 이 된다. 이차식과 삼차식에서 앞서 배운 판별식과 같음을 확인하고, 삼차항이 없는 사차식의 식과 곱의 판별식을 구한다.
requires: [function, mathematical-induction, finite-set, disjoint-union-count, cartesian-product, prime-number, even-and-odd, ring, ring-homomorphism, integral-domain, field, characteristic-of-a-ring, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, formal-derivative, multiple-roots-and-derivative, splitting-field, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, integers-modulo-n, discriminant-of-a-cubic, sylvester-matrix-and-resultant, resultant-as-determinant-of-multiplication, resultant-and-roots, resultant-and-common-factors]
sources:
  - ref: mathlib4-polynomial-discriminant
    loc: "Mathlib/RingTheory/Polynomial/Resultant/Basic.lean:77–86 (sylvesterDeriv), 933–937 (discr), 940 (discr_C), 945 (discr_of_degree_eq_one), 958 (discr_of_degree_eq_two), 975–988 (resultant_deriv), 1019–1025 (discr_of_degree_eq_three)"
    checked: original
    note: "출처는 모닉이 아닌 다항식까지 정의한다. f 와 f′ 의 실베스터 행렬에서 최고차계수가 든 행을 그 계수로 나눈 꼴의 행렬식에 부호를 붙이고, f 와 f′ 의 종결식이 부호와 최고차계수와 판별식의 곱임을 resultant_deriv 로 보인다. 부호의 지수는 m(m − 1)/2 로 이 항목과 같다. 모닉이면 최고차계수가 1 이므로 이 항목의 정의가 된다. 상수 다항식의 판별식을 1 로 두는 것(discr_C)은 이 항목이 다루지 않는다. 일차식에서 1, 이차식에서 b² − 4ac, 삼차식의 식은 출처의 것을 모닉으로 두면 (1)의 처음 세 줄이다."
  - ref: judson-abstract-algebra
    loc: "17.6 Additional Exercises, 연습문제 1 (p.222), 7 (p.223); 22.1절 Lemma 22.5 (p.279); 23.5 Exercises, 연습문제 22 (p.309)"
    checked: original
    note: "23.5절의 연습문제는 표수가 0 인 체 위의 근이 서로 다른 다항식에서 근의 차 α_i − α_j (i < j) 를 모두 곱한 것의 제곱을 판별식이라 하고, 이차식과 이차항이 없는 삼차식의 식을 보이라고 한다. (3)이 그 꼴이고, 이 항목은 종결식으로 정의하므로 근을 쓰지 않고 정해진다. Lemma 22.5 는 근이 서로 다른 것과 f, f′ 가 서로소인 것이 같다는 것으로, (4)의 (ㄴ)과 (ㄹ)이 같다는 부분이다. 17.6절은 이차방정식의 판별식을 b² − 4ac 로, 이차항이 없는 삼차방정식 y³ + py + q = 0 의 판별식을 p³/27 + q²/4 로 정하고 부호와 실근의 개수를 잇는다. 뒤의 것에 −108 을 곱한 것이 이 항목의 값 −4p³ − 27q² 이므로 부호의 뜻이 반대이다."
  - ref: chen-napkin
    loc: "More properties of the discriminant 장, 문제 [Root representation of Δ_K], alg-NT/discriminant.tex:51–64"
    checked: original
    note: "출처는 문제 안에서 정수 계수 다항식의 판별식을 최고차계수의 2n − 2 제곱과 근의 차의 제곱의 곱으로 정한다. 모닉이면 (3)의 오른쪽이다."
  - ref: stein-algebraic-number-theory
    loc: "6.2절 Discriminants, Remark 6.2.3, p.72"
    checked: original
    note: "출처는 모닉 다항식의 판별식을 근의 차의 곱으로 정하는 것도 표준이라고 적고, 이어서 이 판별식이 방데르몽드 행렬식의 제곱이라고 한다. 앞의 문장에는 제곱이라는 말이 없다. (3)이 제곱까지 적은 꼴이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$R$가 단위원 $1$을 갖는 가환환([[ring|환]]의 뜻)이고 $m \ge 1$이며 $f \in R[X]$가 차수가 $m$인 모닉 다항식([[degree-of-a-polynomial|다항식의 차수]]의 뜻)이라 하자. $f'$는 [[formal-derivative|형식적 도함수]]이고 $0$이거나 차수가 $m - 1$ 이하이다. 종결식 $\mathfrak{R}_{m,n}$은 [[sylvester-matrix-and-resultant|실베스터 행렬과 종결식]]의 것, 계수를 옮긴 다항식 $f^\varphi$는 [[evaluation-homomorphism|대입 준동형]]의 것, 원소 앞의 정수는 정수배이다. $m(m - 1)$은 짝수이므로 $\frac{m(m-1)}{2}$은 $0$ 이상인 정수이다.
$$
\begin{aligned}
&\mathfrak{D}(f) \\
&\quad = (-1)^{\frac{m(m-1)}{2}}\, \mathfrak{R}_{m,m-1}(f, f')
\end{aligned}
$$
를 $f$의 **판별식**(discriminant)이라 한다. $\mathfrak{D}(f) \in R$이다. 이 항목은 모닉 다항식의 판별식만 정의한다. 다음이 성립한다.

1. (차수가 작을 때) $b, c, d, p, q \in R$이다.
   - (i) $m = 1$이면 $\mathfrak{D}(f) = 1$이다.
   - (ii) $f = X^2 + bX + c$이면 $\mathfrak{D}(f) = b^2 - 4c$이다.
   - (iii) $m = 3$이면 $\mathfrak{D}(f)$는 [[discriminant-of-a-cubic|삼차식의 판별식]]의 $\mathfrak{D}(f)$와 같다.
   - (iv) $f = X^4 + pX^2 + qX + d$이면
     $$
     \begin{aligned}
     &\mathfrak{D}(f) = 256d^3 \\
     &\quad - 128p^2d^2 + 16p^4d \\
     &\quad + 144pq^2d - 4p^3q^2 \\
     &\quad - 27q^4
     \end{aligned}
     $$
     이다.
2. (계수 옮기기) $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이면 $\mathfrak{D}(f^\varphi) = \varphi(\mathfrak{D}(f))$이다.
3. (근의 차) $S$가 [[integral-domain|정역]]이고 $\varphi : R \to S$가 $\varphi(1) = 1$인 환 준동형이며, $r_1, \dots, r_m \in S$이고 $f^\varphi = (X - r_1) \cdots (X - r_m)$이라 하자. $T_m$을 $1 \le i < j \le m$인 정수의 순서쌍 $(i, j)$ 전체의 집합이라 하면
   $$
   \varphi(\mathfrak{D}(f)) = \prod_{(i,j) \in T_m} (r_i - r_j)^2
   $$
   이다. 오른쪽은 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]이고, $m = 1$이면 $T_1 = \emptyset$이라 $1$이다.
4. (중근) $R$가 [[field|체]] $k$라 하자. 체 $E$와 $\varphi(1) = 1$인 환 준동형 $\varphi : k \to E$로서 $f^\varphi = (X - r_1) \cdots (X - r_m)$인 $r_1, \dots, r_m \in E$가 있는 것이 늘 있다. 이런 $E$, $\varphi$, $r_1, \dots, r_m$을 어떻게 잡아도 다음 네 조건은 서로 동치이다.
   - (ㄱ) $\mathfrak{D}(f) = 0$이다.
   - (ㄴ) $f^\varphi$가 $E$ 안에 [[multiple-roots-and-derivative|중근]]을 갖는다.
   - (ㄷ) $r_i = r_j$이고 $i \ne j$인 $i$, $j$가 있다.
   - (ㄹ) $pf + qf' = 1$인 $p, q \in k[X]$가 없다.
5. (곱의 판별식) $R$가 정역 $D$이고 $l \ge 1$이며 $g \in D[X]$가 차수가 $l$인 모닉 다항식이면
   $$
   \mathfrak{D}(fg) = \mathfrak{D}(f)\, \mathfrak{D}(g)\, \mathfrak{R}_{m,l}(f, g)^2
   $$
   이다.
6. (표수가 소수일 때) $p$가 [[prime-number|소수]]이고 $R$의 [[characteristic-of-a-ring|표수]]가 $p$이면, 모든 $c \in R$에서 $\mathfrak{D}(X^p - c) = 0$이다.
:::

:::english
Let $R$ be a commutative ring with identity $1$, $m \ge 1$, and let $f \in R[X]$ be a monic polynomial of degree $m$. Let $f'$ be its formal derivative, which is zero or of degree at most $m - 1$. The resultant $\mathfrak{R}_{m,n}$ and the polynomial $f^\varphi$ are those of the corresponding entries, and an integer in front of an element means an integer multiple. Since $m(m - 1)$ is even, $\frac{m(m-1)}{2}$ is an integer $\ge 0$. The element
$$
\begin{aligned}
&\mathfrak{D}(f) \\
&\quad = (-1)^{\frac{m(m-1)}{2}}\, \mathfrak{R}_{m,m-1}(f, f')
\end{aligned}
$$
of $R$ is called the **discriminant** of $f$. This entry defines the discriminant of monic polynomials only. The following hold.

1. (Small degrees) Let $b, c, d, p, q \in R$.
   - (i) If $m = 1$, then $\mathfrak{D}(f) = 1$.
   - (ii) If $f = X^2 + bX + c$, then $\mathfrak{D}(f) = b^2 - 4c$.
   - (iii) If $m = 3$, then $\mathfrak{D}(f)$ equals the $\mathfrak{D}(f)$ of the entry on the discriminant of a cubic.
   - (iv) If $f = X^4 + pX^2 + qX + d$, then
     $$
     \begin{aligned}
     &\mathfrak{D}(f) = 256d^3 \\
     &\quad - 128p^2d^2 + 16p^4d \\
     &\quad + 144pq^2d - 4p^3q^2 \\
     &\quad - 27q^4.
     \end{aligned}
     $$
2. (Mapping coefficients) If $S$ is a commutative ring with identity and $\varphi : R \to S$ is a ring homomorphism with $\varphi(1) = 1$, then $\mathfrak{D}(f^\varphi) = \varphi(\mathfrak{D}(f))$.
3. (Differences of roots) Let $S$ be an integral domain, $\varphi : R \to S$ a ring homomorphism with $\varphi(1) = 1$, $r_1, \dots, r_m \in S$ and $f^\varphi = (X - r_1) \cdots (X - r_m)$. Let $T_m$ be the set of all pairs $(i, j)$ of integers with $1 \le i < j \le m$. Then
   $$
   \varphi(\mathfrak{D}(f)) = \prod_{(i,j) \in T_m} (r_i - r_j)^2.
   $$
   The right-hand side is a product over a finite set; for $m = 1$ we have $T_1 = \emptyset$ and it is $1$.
4. (Multiple roots) Let $R$ be a field $k$. There always are a field $E$ and a ring homomorphism $\varphi : k \to E$ with $\varphi(1) = 1$ such that $f^\varphi = (X - r_1) \cdots (X - r_m)$ for some $r_1, \dots, r_m \in E$. For every choice of such $E$, $\varphi$, $r_1, \dots, r_m$, the following four conditions are equivalent.
   - (ㄱ) $\mathfrak{D}(f) = 0$.
   - (ㄴ) $f^\varphi$ has a multiple root in $E$.
   - (ㄷ) There are $i \ne j$ with $r_i = r_j$.
   - (ㄹ) There are no $p, q \in k[X]$ with $pf + qf' = 1$.
5. (Discriminant of a product) If $R$ is an integral domain $D$, $l \ge 1$, and $g \in D[X]$ is monic of degree $l$, then
   $$
   \mathfrak{D}(fg) = \mathfrak{D}(f)\, \mathfrak{D}(g)\, \mathfrak{R}_{m,l}(f, g)^2.
   $$
6. (Prime characteristic) If $p$ is a prime and $R$ has characteristic $p$, then $\mathfrak{D}(X^p - c) = 0$ for every $c \in R$.
:::

## 직관

중근은 $f$와 $f'$의 공통근입니다. 두 다항식에 공통근이 있는지를 계수만으로 알려 주는 것이 종결식이므로, $f$와 $f'$의 종결식이 $0$인지를 보면 중근이 있는지 알 수 있습니다. 이차방정식의 $b^2 - 4c$가 $0$이면 중근이라는 것이 $m = 2$인 경우입니다.

$f = (X - r_1) \cdots (X - r_m)$이면 $f'(r_i)$는 $r_i$와 다른 근들의 차의 곱입니다. 이것을 모든 $i$에 걸쳐 곱하면 두 근 $r_i$, $r_j$의 차가 $r_i - r_j$로 한 번, $r_j - r_i$로 한 번 나옵니다. 둘을 묶으면 $-(r_i - r_j)^2$이고, 이런 묶음이 $\frac{m(m-1)}{2}$개 있습니다. 정의에 붙인 부호는 이 음의 부호들을 없애 (3)의 깔끔한 꼴을 만들려는 것입니다.

(5)의 뜻도 근으로 보면 보입니다. $fg$의 근 두 개를 고를 때 둘 다 $f$에서, 둘 다 $g$에서, 하나씩 고르는 세 경우가 있고, 하나씩 고른 차들의 곱이 종결식입니다.

## 증명

:::idea
(1)은 종결식을 나머지로 만든 $m \times m$ 행렬의 행렬식으로 바꾸어 계산한다. (3)은 종결식을 $f'(r_1) \cdots f'(r_m)$으로 쓰고 차를 두 개씩 묶는다. (5)는 $(fg)' = f'g + fg'$에서 $f$의 배수를 버리고 종결식의 곱셈 공식을 쓴다.
:::

:::hint
$f = (X - r_i)h$이면 $f'(r_i)$는 얼마인가요?
:::

:::hint
(5)에서 $\mathfrak{R}(f, f'g + fg')$은 $f$의 배수 $fg'$을 빼도 같은가요? $f$가 모닉이므로 형식적 차수는 걱정하지 않아도 됩니다.
:::

:::proof
"종결식 항목"은 [[sylvester-matrix-and-resultant|실베스터 행렬과 종결식]]을, "나머지 항목"은 [[resultant-as-determinant-of-multiplication|종결식은 곱하기 사상의 행렬식이다]]를, "근 항목"은 [[resultant-and-roots|근으로 쓴 종결식]]을 뜻한다. $f$가 모닉이므로 나머지 항목의 (1)에 의해 $\mathfrak{R}_{m,m-1}(f, f') = \det \operatorname{Rem}_f(f')$이다.

**1의 증명.** (i) $m = 1$이면 $f' = 1$이고 종결식 항목의 (2)에 의해 $\mathfrak{R}_{1,0}(f, 1) = 1$이다.

(ii) $f' = 2X + b$이고 $Xf' = 2X^2 + bX$의 나머지는 $-bX - 2c$이다. 따라서
$$
\operatorname{Rem}_f(f') = \begin{pmatrix} -b & -2c \\ 2 & b \end{pmatrix}
$$
이고 행렬식은 $-b^2 + 4c$이다. 부호 $(-1)^1$을 붙이면 $b^2 - 4c$이다.

(iii) $f = X^3 + aX^2 + bX + c$라 하자. $f' = 3X^2 + 2aX + b$이고, $Xf' - 3f = -aX^2 - 2bX - 3c$이다. 이것에 $X$를 곱하고 $af$를 더하면 $X^2f'$의 나머지 $(a^2 - 2b)X^2 + (ab - 3c)X + ac$를 얻는다. 따라서
$$
\begin{aligned}
&\operatorname{Rem}_f(f') \\
&= \begin{pmatrix} a^2 - 2b & ab - 3c & ac \\ -a & -2b & -3c \\ 3 & 2a & b \end{pmatrix}
\end{aligned}
$$
이다. 첫째 열로 전개하면 행렬식은
$$
\begin{aligned}
&(a^2 - 2b)(6ac - 2b^2) \\
&\quad + a(ab^2 - 3bc - 2a^2c) \\
&\quad + 3(9c^2 - abc) \\
&= -a^2b^2 + 4b^3 + 4a^3c \\
&\quad - 18abc + 27c^2
\end{aligned}
$$
이다. 부호 $(-1)^3$을 붙이면 삼차식의 판별식의 식이다.

(iv) $f' = 4X^3 + 2pX + q$이고, $f$로 나눈 나머지를 차례로 구하면 $Xf' - 4f$, $X^2f' - 4Xf$는 차수가 $3$ 이하라 그대로 나머지이고, $X^3f'$의 나머지는 $X(X^2f' - 4Xf) + 2pf$이다. 계수를 행으로 적으면
$$
\begin{aligned}
&(-3q,\ 2p^2 - 4d,\ 2pq,\ 2pd), \\
&(-2p,\ -3q,\ -4d,\ 0), \\
&(0,\ -2p,\ -3q,\ -4d), \\
&(4,\ 0,\ 2p,\ q)
\end{aligned}
$$
가 $\operatorname{Rem}_f(f')$의 네 행이다. $j$번째 행과 첫째 열을 지운 소행렬의 행렬식을 $\delta_j$라 하면
$$
\begin{aligned}
\delta_1 &= 9q^3 - 32pqd, \\
\delta_2 &= -32pd^2 + 8p^3d \\
&\quad + 12q^2d - 2p^2q^2, \\
\delta_4 &= -64d^3 + 16p^2d^2 \\
&\quad - 6pq^2d
\end{aligned}
$$
이고, 셋째 행의 첫 성분은 $0$이다. 첫째 열 전개에 의해 행렬식은 $-3q\,\delta_1 + 2p\,\delta_2 - 4\,\delta_4$이고, 정리하면 진술의 식이다. 부호는 $(-1)^6 = 1$이다.

**2의 증명.** 형식적 도함수의 (7)에 의해 $(f^\varphi)' = (f')^\varphi$이고 $f^\varphi$는 차수가 $m$인 모닉 다항식이므로, 종결식 항목의 (5)에서 나온다.

**3의 증명.** (2)에 의해 $\varphi(\mathfrak{D}(f)) = \mathfrak{D}(f^\varphi)$이므로 $R = S$이고 $f = (X - r_1) \cdots (X - r_m)$이라 해도 된다. $i$를 고정하고 $j \ne i$인 $X - r_j$를 모두 곱한 것을 $h_i$라 하면 $f = (X - r_i)h_i$이고, 곱의 법칙(형식적 도함수의 (3))에 의해 $f' = h_i + (X - r_i)h_i'$이므로 $f'(r_i) = h_i(r_i) = \prod_{j \ne i} (r_i - r_j)$이다. 근 항목의 (2)에 의해
$$
\begin{aligned}
&\mathfrak{R}_{m,m-1}(f, f') = f'(r_1) \cdots f'(r_m) \\
&\quad = \prod_{(i,j) \in W} (r_i - r_j)
\end{aligned}
$$
이다. $W$는 $1$ 이상 $m$ 이하인 정수의 순서쌍 $(i, j)$ 가운데 $i \ne j$인 것 전체이고, 둘째 등호는 유한집합 위의 곱의 (7)이다. $W$는 $T_m$과 $\{(j, i) : (i, j) \in T_m\}$의 서로소인 합집합이므로, 같은 항목의 (6)의 (i), (3), (4)에 의해 위의 곱은
$$
\begin{aligned}
&\prod_{(i,j) \in T_m} (r_i - r_j)(r_j - r_i) \\
&\quad = (-1)^{|T_m|} \prod_{(i,j) \in T_m} (r_i - r_j)^2
\end{aligned}
$$
이다. $|T_m| = \frac{m(m-1)}{2}$임을 $m$에 대한 귀납법으로 본다. $T_1 = \emptyset$이고, $T_{m+1}$은 $T_m$과 원소가 $m$개인 $\{(i, m + 1) : 1 \le i \le m\}$의 서로소인 합집합이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $|T_{m+1}| = \frac{m(m-1)}{2} + m = \frac{(m+1)m}{2}$이다. 정의에 붙은 부호와 $(-1)^{|T_m|}$의 곱은 $1$이므로 결론을 얻는다.

**4의 증명.** 이런 $E$, $\varphi$, $r_1, \dots, r_m$이 있다는 것은 [[splitting-field|분해체]]의 (10)과 (1)의 (i)이다($f^\varphi$는 모닉이다).

(ㄱ)과 (ㄷ): $E$는 정역이고 $\varphi$는 단사이므로 (3)과 유한집합 위의 곱의 (8)에서 나온다. (ㄷ)이면 $(X - r_i)^2 \mid f^\varphi$이므로 (ㄴ)이다. (ㄴ)이면 중근 $s$는 $f^\varphi$의 근이므로 $s = r_i$인 $i$가 있고, 중근과 도함수의 (1)에 의해 $(f^\varphi)'(r_i) = 0$이다. (3)의 증명에 의해 $\prod_{j \ne i}(r_i - r_j) = 0$이므로 $r_i = r_j$이고 $j \ne i$인 $j$가 있다. 곧 (ㄷ)이다.

(ㄱ)과 (ㄹ): $f$의 $m$차 계수는 $1$이므로 [[resultant-and-common-factors|종결식과 공통인수]]의 (5)를 $f$와 $f'$에 쓰면 $\mathfrak{R}_{m,m-1}(f, f') \ne 0$인 것은 정확히 $pf + qf' = 1$인 $p$, $q$가 있을 때이다($m = 1$이어도 형식적 차수의 합이 $1$이라 쓸 수 있다).

**5의 증명.** $fg$는 차수가 $m + l$인 모닉 다항식이다. $e = m + l - 1$로 두면 $(fg)' = f'g + fg'$은 $0$이거나 차수가 $e$ 이하이다. 근 항목의 (4)의 (ii)에 의해
$$
\begin{aligned}
&\mathfrak{R}_{m+l,e}(fg, (fg)') \\
&\quad = \mathfrak{R}_{m,e}(f, (fg)')\, \mathfrak{R}_{l,e}(g, (fg)')
\end{aligned}
$$
이다. $f$는 $(fg)' - f'g = fg'$을 나누므로 나머지 항목의 (3)에 의해 $\operatorname{Rem}_f((fg)') = \operatorname{Rem}_f(f'g)$이고, 나머지 항목의 (1)과 근 항목의 (4)의 (i)에 의해
$$
\begin{aligned}
&\mathfrak{R}_{m,e}(f, (fg)') = \mathfrak{R}_{m,e}(f, f'g) \\
&\quad = \mathfrak{R}_{m,m-1}(f, f')\, \mathfrak{R}_{m,l}(f, g)
\end{aligned}
$$
이다. 같은 까닭으로 둘째 인수는 $\mathfrak{R}_{l,m}(g, f)\, \mathfrak{R}_{l,l-1}(g, g')$이고, 종결식 항목의 (3)에 의해 $\mathfrak{R}_{l,m}(g, f) = (-1)^{ml}\, \mathfrak{R}_{m,l}(f, g)$이다. 부호는
$$
\begin{aligned}
&\frac{(m+l)(m+l-1)}{2} \\
&\quad = \frac{m(m-1)}{2} + \frac{l(l-1)}{2} + ml
\end{aligned}
$$
이므로 양쪽이 맞는다.

**6의 증명.** 형식적 도함수의 (2)와 (6)에 의해 $(X^p - c)' = 0$이다. $p \ge 1$이므로 종결식 항목의 (6)의 (iii)에 의해 종결식이 $0$이다.
:::

## 예시와 반례

:::example[두 사차식]
$X^4 + 1$은 $p = q = 0$, $d = 1$이므로 판별식이 $256$입니다. $\mathbb{C}$에서 서로 다른 네 근을 갖는다는 것과 맞습니다. $X^4 - X^2$은 $p = -1$, $q = d = 0$이므로 판별식이 $0$이고, 실제로 $X^2(X - 1)(X + 1)$이라 $0$이 중근입니다.
:::

:::example[곱의 판별식]
$f = X^2 - 1$, $g = X - 3 \in \mathbb{Z}[X]$이면 $\mathfrak{D}(f) = 4$, $\mathfrak{D}(g) = 1$이고 $\mathfrak{R}_{2,1}(f, g) = g(1)g(-1) = (-2)(-4) = 8$입니다. (5)에 의해 $\mathfrak{D}(fg) = 4 \cdot 64 = 256$입니다. 근 $1$, $-1$, $3$의 차의 제곱을 곱한 $2^2 \cdot 2^2 \cdot 4^2 = 256$과 같습니다.
:::

:::counterexample[체에 근이 없어도 판별식이 0인 경우]
$\mathbb{Q}[X]$에서 $f = (X^2 - 2)^2$은 유리수인 근이 하나도 없습니다. 그런데 (5)에 의해 $\mathfrak{D}(f)$는 $\mathfrak{R}_{2,2}(X^2 - 2, X^2 - 2)^2 = 0$의 배수라 $0$입니다. 판별식이 $0$이라는 것은 $f$의 근이 모두 들어 있는 체에 중근이 있다는 뜻이고, 처음의 체에 근이 있다는 뜻이 아닙니다.
:::

:::counterexample[표수가 2인 체 위의 이차식]
$\mathbb{Z}[X]$에서 $X^2 + 1$의 판별식은 $-4$로 $0$이 아닙니다. 계수를 [[integers-modulo-n|법 2의 정수]]로 옮기면 (2)에 의해 판별식이 $[-4] = [0]$이 됩니다. 실제로 $\mathbb{Z}_2[X]$에서 $X^2 + [1] = (X + [1])^2$이라 $[1]$이 중근입니다. 표수가 $2$이면 $b^2 - 4c = b^2$이므로 이차식의 판별식이 $0$인지는 $b$만으로 정해집니다.
:::

## 확인 질문

:::check[$X^m - 1 \in \mathbb{Z}[X]$의 판별식은 부호를 빼면 얼마인가?]
$f' = mX^{m-1}$이므로 $\mathfrak{R}_{m,m-1}(f, f') = m^m\, \mathfrak{R}_{m,m-1}(f, X^{m-1})$이고, 곱셈 공식에 의해 뒤의 종결식은 $\mathfrak{R}_{m,1}(f, X)^{m-1}$입니다. $\mathfrak{R}_{m,1}(f, X) = (-1)^m f(0) = (-1)^{m+1}$이므로 부호를 빼면 $m^m$입니다. $m = 2$이면 $4$, $m = 3$이면 $-27$입니다.
:::

:::check[실수 계수 모닉 이차식의 판별식이 음수이면 (3)과 어긋나는가?]
아닙니다. 근 $r_1$, $r_2$가 실수가 아닌 복소수이면 $r_1 - r_2$는 순허수이고 그 제곱은 음의 실수입니다. (3)의 $S$는 근이 들어 있는 정역, 여기서는 $\mathbb{C}$입니다.
:::
