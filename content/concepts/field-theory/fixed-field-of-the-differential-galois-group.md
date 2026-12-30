---
title: 미분 갈루아 군의 고정체
title_en: The Fixed Field of the Differential Galois Group
aliases: [미분 갈루아 군이 고정하는 원소, 매장의 확장, fixed field of the differential Galois group]
kind: theorem
field: field-theory
msc: ["12H05", "12F10"]
level: undergrad
summary: 피카르–베시오 확대의 원소 가운데 미분 갈루아 군이 모두 고정하는 것은 바닥 미분체의 원소뿐이다. 바닥에 없는 원소를 움직이는 체의 매장을 먼저 만들고, 그것이 있으면 미분과 교환하는 자기동형도 있다는 것을 관계 아이디얼로 보인다.
requires: [differential-galois-group, solution-ring-is-simple, existence-of-picard-vessiot-extensions, picard-vessiot-extension, coordinate-ring-of-invertible-matrices, derivations-on-a-rational-function-field, derivation-on-a-finite-extension, fixed-field, orbit-of-an-action, algebraically-closed-field, algebraic-element-and-minimal-polynomial, isomorphism-extension-to-simple-extension, kronecker-theorem, universal-property-of-field-of-fractions, factor-theorem-for-polynomials]
proof: full
sources:
  - ref: singer-differential-galois
    loc: "1.3절, Theorem 1.3.9, pp.13–14; Corollary 1.3.10, p.14"
    checked: original
    note: "출처의 Corollary 1.3.10 의 1)이 (3)이다. 같은 따름정리의 3)은 항등성분의 고정체가 바닥 체의 대수적 폐포라는 것이고, 이 항목의 (4)는 대수적인 원소를 유한한 궤도로 알아본다. 출처는 증명을 다른 책의 1.3장에 맡긴다. 이 항목은 체의 매장으로 원소를 움직인 뒤 (2)의 매장을 관계 아이디얼의 거듭제곱 조건에 대입해 증명한다."
  - ref: dyckerhoff-inverse-differential-galois
    loc: "4절 The Galois Correspondence, Lemma 4.1, Proposition 4.2, p.13"
    checked: original
    note: "닫힌 부분군 H 의 불변원이 바닥 체인 것은 정확히 H 가 군 전체일 때라는 진술이고, 군이 작용하는 스킴의 몫으로 증명한다. (3)은 상수체가 대수적으로 닫힌 경우의 점에 대한 진술이다."
status: reviewed
review_note: "2026-12-30 자기 검토(줄 단위 재독, 인용 번호 대조, 경계값 대입)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
피카르–베시오 확대와 $K(F)$는 [[picard-vessiot-extension|피카르–베시오 확대]], $\operatorname{Aut}^{\delta}(E/K)$와 $\Gamma_F$는 [[differential-galois-group|미분 갈루아 군]], $S_A$는 [[existence-of-picard-vessiot-extensions|피카르–베시오 확대의 존재]], $E[X, D^{-1}]$은 [[coordinate-ring-of-invertible-matrices|가역행렬의 좌표환]], 원소 유한 개를 붙인 체는 [[derivations-on-a-rational-function-field|유리함수체의 미분]]의 것이다. 고정체 $E^H$는 [[fixed-field|고정체]], 궤도는 [[orbit-of-an-action|궤도]], 대수적과 최소다항식은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이다.

다음이 성립한다.

1. (매장의 확장) $E$가 체이고 $K_1$이 $E$의 부분체이며, $E$가 $K_1$에 유한 개의 원소를 붙인 체라 하자. $\Omega_0$이 체이고 $\varphi : K_1 \to \Omega_0$이 $\varphi(1) = 1$인 환 준동형이면, $\Omega_0$의 확대체 $\Omega$와 $K_1$에서 $\varphi$와 같은 환 준동형 $E \to \Omega$가 있다.
2. (바닥 밖의 원소를 움직이는 매장) $K$가 표수가 $0$인 미분체이고 $E$가 $K$의 미분 확대체이며 $K$에 유한 개의 원소를 붙인 체라 하자. $x \in E$이고 $x \notin K$이면, $E$의 확대체 $\Omega$와, $K$의 원소를 고정하고 $j(x) \ne x$인 환 준동형 $j : E \to \Omega$가 있다.

아래에서 $K$는 표수가 $0$이고 $C = \operatorname{Const}(K)$가 [[algebraically-closed-field|대수적으로 닫힌 체]]인 미분체, $A \in M_{n \times n}(K)$, $E$는 $K$ 위의 $Y' = AY$의 피카르–베시오 확대이고 $G = \operatorname{Aut}^{\delta}(E/K)$이다.

3. (고정체) $E^{G} = K$이다. 곧 $x \in E$이고 $x \notin K$이면 $\sigma(x) \ne x$인 $\sigma \in G$가 있다.
4. (대수적인 원소와 유한한 궤도) $x \in E$가 $K$ 위에서 대수적인 것은 정확히 $x$의 $G$에 의한 궤도가 유한집합일 때이다. 이때 궤도의 서로 다른 원소를 $x_1, \dots, x_r$이라 하면 $x$의 $K$ 위의 최소다항식은 $\prod_{i=1}^{r}(T - x_i)$이다.
:::

:::english
The following hold.

1. (Extending embeddings) Let $E$ be a field, $K_1$ a subfield of $E$, and suppose $E$ is obtained from $K_1$ by adjoining finitely many elements. If $\Omega_0$ is a field and $\varphi : K_1 \to \Omega_0$ is a ring homomorphism with $\varphi(1) = 1$, there are an extension field $\Omega$ of $\Omega_0$ and a ring homomorphism $E \to \Omega$ agreeing with $\varphi$ on $K_1$.
2. (An embedding moving an element outside the base) Let $K$ be a differential field of characteristic $0$ and $E$ a differential extension field of $K$ obtained from $K$ by adjoining finitely many elements. If $x \in E$ and $x \notin K$, there are an extension field $\Omega$ of $E$ and a ring homomorphism $j : E \to \Omega$ fixing the elements of $K$ with $j(x) \ne x$.

Below, $K$ is a differential field of characteristic $0$ whose field of constants $C = \operatorname{Const}(K)$ is algebraically closed, $A \in M_{n \times n}(K)$, $E$ is a Picard–Vessiot extension of $K$ for $Y' = AY$, and $G = \operatorname{Aut}^{\delta}(E/K)$.

3. (The fixed field) $E^{G} = K$. That is, if $x \in E$ and $x \notin K$, there is $\sigma \in G$ with $\sigma(x) \ne x$.
4. (Algebraic elements and finite orbits) An element $x \in E$ is algebraic over $K$ if and only if its orbit under $G$ is a finite set. In that case, if $x_1, \dots, x_r$ are the distinct elements of the orbit, the minimal polynomial of $x$ over $K$ is $\prod_{i=1}^{r}(T - x_i)$.
:::

## 직관

군이 너무 작으면 바닥에 없는 원소도 우연히 고정될 수 있습니다. (3)은 미분 갈루아 군이 그럴 만큼 작지 않다고 말합니다. 체스판의 말이 어느 칸에 있든 그것을 움직이는 수가 적어도 하나 있는 것과 같습니다. 이 정리가 있어야 중간 미분체를 부분군에서 되찾을 수 있습니다.

증명은 두 걸음입니다. 첫 걸음에서는 미분을 잊고, 바닥에 없는 원소 $x$를 움직이는 매장 $j$를 더 큰 체 안으로 만듭니다. $x$가 대수적이면 다른 근으로 보내고, 초월적이면 $x + 1$로 보냅니다. 이 $j$는 미분과 아무 상관이 없습니다.

둘째 걸음에서는, $G$가 $x$를 고정한다는 것을 $F$의 다항식의 관계로 적습니다. 그 관계는 거듭제곱하면 $I_FE$에 속하고, $I_F$의 원소는 $j(F)$에서도 $0$입니다. 그래서 $G$가 $x$를 고정하면 $j$도 $x$를 고정해야 합니다.

## 증명

:::idea
(3)에서 $x = b(F)/c(F)$로 쓰고 $c(F)b - b(F)c \in E[X, D^{-1}]$을 생각한다. $G$가 $x$를 고정하면 이것은 모든 $Fg$에서 $0$이므로 거듭제곱이 $I_FE$에 속한다. $X$에 $j(F)$를 대입하면 (2)와 모순이다.
:::

:::hint
$P \in I_F$이면 $P(j(F))$는 얼마인가요? $P$의 계수가 $K$에 있다는 것을 쓰세요.
:::

:::proof
**1.** $E = K_1(y_1, \dots, y_m)$이라 하고, $m$에 대한 귀납법으로 원소 하나를 붙이는 경우만 보이면 된다. $y \in E$라 하자.

$y$가 $K_1$ 위에서 대수적이면 최소다항식 $p$의 계수를 $\varphi$로 옮긴 $p^{\varphi} \in \Omega_0[T]$는 차수가 $1$ 이상이다. [[kronecker-theorem|크로네커 정리]]의 (3)의 (iii)과 유리함수체의 미분의 (2)에 의해 $p^{\varphi}$의 근 $\beta$를 갖는 $\Omega_0$의 확대체 $\Omega_1$이 있다. [[isomorphism-extension-to-simple-extension|단순 확대로의 동형 연장]]의 (3)에 의해 $\varphi$는 $y$를 $\beta$로 보내는 환 준동형 $K_1(y) \to \Omega_1$로 늘어난다.

$y$가 $K_1$ 위에서 초월적이면 $\Omega_1 = \Omega_0(t)$를 $\Omega_0$ 위의 $t$의 [[derivations-on-a-rational-function-field|유리함수체]]라 하자. $p(y)$를 $p^{\varphi}(t)$로 보내는 함수 $K_1[y] \to \Omega_1$은 단사인 환 준동형이므로, [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (2)에 의해 $K_1[y]$의 분수체 $K_1(y)$로 늘어난다.

**2.** *$x$가 $K$ 위에서 대수적인 경우.* 최소다항식을 $p \in K[T]$라 하면 $x \notin K$이므로 $\deg p \ge 2$이다. $E[T]$에서 $p = (T - x)q$이고 $\deg q \ge 1$이다. 형식적으로 미분한 것을 $\dot{p}$로 쓰면 $\dot{p}(x) = q(x)$이고, [[derivation-on-a-finite-extension|유한 확대로 늘인 미분]]의 (2)의 (i)에 의해 $\dot{p}(x) \ne 0$이므로 $q(x) \ne 0$이다. 크로네커 정리의 (3)의 (iii)과 유리함수체의 미분의 (2)에 의해 $q$의 근 $\beta$를 갖는 $E$의 확대체 $\Omega_0$이 있다. $q(x) \ne 0$이므로 $\beta \ne x$이고, $p(\beta) = 0$이다. 단순 확대로의 동형 연장의 (5)에 의해 $K$의 원소를 고정하고 $x$를 $\beta$로 보내는 환 준동형 $K(x) \to \Omega_0$이 있다.

*$x$가 초월적인 경우.* $\Omega_0 = E$라 하자. $x + 1$도 $K$ 위에서 초월적이므로 $f(x)$를 $f(x + 1)$로 보내는 단사인 환 준동형 $K[x] \to E$가 있고, 이것은 $K(x) \to \Omega_0$으로 늘어난다.

두 경우 모두, $E$는 $K(x)$에 유한 개의 원소를 붙인 체이므로 (1)에 의해 $\Omega_0$의 확대체 $\Omega$와 그 준동형을 늘이는 $j : E \to \Omega$가 있다. $E \subseteq \Omega_0 \subseteq \Omega$이고 $j(x) \ne x$이다.

**3.** $F$가 $E$를 생성하는 기본해 행렬이라 하자. $K \subseteq E^G$이다. $x \in E^G$이고 $x \notin K$라 하고 모순을 얻는다. [[solution-ring-is-simple|해가 생성하는 환과 피카르–베시오 확대의 유일성]]의 (3)에 의해 $E$는 $P(F)$($P \in S_A$) 전체의 환의 분수체이므로, $b, c \in S_A$가 있어 $c(F) \ne 0$이고 $x = b(F)c(F)^{-1}$이다.
$$
d = c(F)\,b - b(F)\,c \in E[X, D^{-1}]
$$
라 하자. $g \in \Gamma_F$이고 $\sigma_g(F) = Fg$이면 $\sigma_g(b(F)) = b(Fg)$이고 $\sigma_g(c(F)) = c(Fg)$이므로 $x = \sigma_g(x) = b(Fg)c(Fg)^{-1}$이다. 따라서
$$
\begin{aligned}
d(Fg) &= c(F)b(Fg) - b(F)c(Fg) \\
&= 0
\end{aligned}
$$
이다. 미분 갈루아 군의 (2)의 (ii)에 의해 $d^m \in I_FE$인 정수 $m \ge 1$이 있다.

(2)의 $\Omega$와 $j$를 잡자. $j(F) \in GL_n(\Omega)$이다. $P \in I_F$이면 $P$의 계수는 $K$에 있으므로 $P(j(F)) = j(P(F)) = 0$이다. $E \subseteq \Omega$이므로 $E[X, D^{-1}]$의 원소에 $j(F)$를 대입할 수 있고, $I_FE$의 원소는 $j(F)$에서 $0$이다. 따라서 $d(j(F))^m = 0$이고 $d(j(F)) = 0$이다. 그런데
$$
\begin{aligned}
&d(j(F)) \\
&\quad = c(F)\,j(b(F)) - b(F)\,j(c(F)) \\
&\quad = c(F)\,j(c(F))\,\bigl(j(x) - x\bigr)
\end{aligned}
$$
이고, $c(F) \ne 0$, $j(c(F)) \ne 0$, $j(x) \ne x$이므로 $0$이 아니다. 모순이다.

**4.** $x$가 $K$ 위에서 대수적이고 최소다항식이 $p$이면, $\sigma \in G$에서 $p(\sigma(x)) = \sigma(p(x)) = 0$이다. $p$의 $E$ 안의 근은 유한 개이므로([[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)) 궤도는 유한집합이다. 거꾸로 궤도가 유한집합이고 그 원소가 $x_1, \dots, x_r$이라 하자. $\sigma \in G$는 궤도를 궤도로 보내는 전단사를 주므로 $h = \prod_{i=1}^{r}(T - x_i)$의 계수를 고정한다. (3)에 의해 $h \in K[T]$이고, $h(x) = 0$이므로 $x$는 대수적이다. $p$를 $x$의 최소다항식이라 하면 $p \mid h$이고, $x_1, \dots, x_r$은 모두 $p$의 근이므로 $\deg p \ge r$이다. 둘 다 모닉이므로 $p = h$이다.
:::

## 예시와 반례

:::example[지수함수와 상수배]
$K = \mathbb{C}(z)$, $z' = 1$이고 $E = K(y)$, $y' = y$가 피카르–베시오 확대이며 $\Gamma_F = \mathbb{C}^{\times}$라 합시다. $y$의 궤도는 $\{cy : c \in \mathbb{C}^{\times}\}$이고 무한집합이므로 (4)에 의해 $y$는 $K$ 위에서 초월적입니다. $y + y^{-1}$은 $c = -1$에서 $-(y + y^{-1})$로 가므로 고정되지 않습니다.
:::

:::example[대수적인 해]
$y' = \dfrac{1}{3z}y$의 해 $y = \sqrt[3]{z}$를 $\mathbb{C}(z)$에 붙인 체에서, $\omega$가 $\omega^3 = 1$, $\omega \ne 1$인 복소수이면 $y$의 궤도는 $y, \omega y, \omega^2y$이고 (4)의 다항식은 $T^3 - z$입니다.
:::

:::counterexample[상수가 새로 생기는 확대의 고정체]
$K = \mathbb{C}(z)$, $z' = 1$이고 $E = K(y, t)$를 $y$, $t$가 부정원인 유리함수체로서 $y' = y$, $t' = 0$인 것이라 합시다. $E$는 상수 $t$를 가지므로 $K$ 위의 피카르–베시오 확대가 아닙니다. $y$를 $cy$($c \in \mathbb{C}^{\times}$)로 보내고 $t$를 고정하는 자기동형만 모으면 $t$가 고정체에 남습니다. 새 상수까지 움직이는 자기동형을 더해야 $t$가 빠집니다.
:::

## 확인 질문

:::check[(3)의 증명에서 j 가 미분과 교환할 필요가 없는 까닭은 무엇인가?]
$j$는 $P(j(F)) = j(P(F))$에만 쓰이고, 이것은 $j$가 $K$의 원소를 고정하는 환 준동형이면 성립합니다. 미분에 관한 정보는 미분 갈루아 군의 (2)의 (ii)에 이미 들어 있습니다.
:::

:::check[G 가 유한군이면 E 의 모든 원소는 어떠한가?]
모든 궤도가 유한집합이므로 (4)에 의해 $E$의 모든 원소가 $K$ 위에서 대수적입니다.
:::
