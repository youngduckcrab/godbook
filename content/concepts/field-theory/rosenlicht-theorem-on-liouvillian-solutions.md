---
title: 리우빌 해에 관한 로젠리히트의 정리
title_en: Rosenlicht's Theorem on Liouvillian Solutions
aliases: [로젠리히트의 정리, 미분방정식의 대수적 해, Rosenlicht theorem]
kind: theorem
field: field-theory
msc: ["12H05", "34M15"]
level: undergrad
summary: 왼쪽이 미지수의 거듭제곱이고 오른쪽이 그보다 전체 차수가 작은 미분다항식인 방정식이 리우빌 확대 안에 해를 가지면, 바닥 미분체의 유한 확대 안에도 해를 갖는다.
requires: [liouvillian-extension, derivations-and-valuations, extension-of-a-discrete-valuation-ring, derivation-of-a-ring, derivation-on-a-finite-extension, derivations-on-a-rational-function-field, total-degree-and-homogeneous-polynomials, extension-field, tower-law, characteristic-of-a-ring, order-at-an-irreducible-polynomial, finite-extension-is-algebraic]
proof: full
sources:
  - ref: khovanskii-comments-on-ritt
    loc: "2.4.1절, Theorem 2.13, p.15"
    checked: original
    note: "진술이 같다. 출처의 algebraic over K 인 해는 유한 확대 안의 해와 같은 말이다. 출처는 이 정리를 로젠리히트의 1973년 논문의 것으로 인용하고, 그 증명이 값매김 이론을 쓴다고 적은 뒤 자신은 무한대에서의 퓌죄 급수로 증명한다. 여기서는 급수 대신 유한 확대로 늘인 무한대의 값매김과 그 잉여체로 탑을 한 칸씩 내려온다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분체, 미분 확대체, $u^{(k)}$는 [[derivation-of-a-ring|환의 미분]]의 것이고, 리우빌 확대는 [[liouvillian-extension|리우빌 확대와 리우빌 해]], 유한 확대는 [[extension-field|확대체]], 전체 차수는 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 것이다. $K$의 유한 확대는 [[derivation-on-a-finite-extension|유한 확대로 늘인 미분]]의 (1)의 미분을 갖는 미분체로 본다.

$K$가 [[characteristic-of-a-ring|표수]]가 $0$인 미분체이고 $n$이 자연수, $m$이 $0$ 이상인 정수라 하자. $Q \in K[Y_0, \dots, Y_m]$은 $0$이거나 전체 차수가 $n$보다 작다. $K$의 미분 확대체의 원소 $u$에 대한 방정식
$$
u^n = Q\bigl(u, u', \dots, u^{(m)}\bigr)
$$
을 생각하자. 다음이 성립한다.

1. (**한 칸 내려오기**) $t$가 $K$의 어떤 미분 확대체의 원소이고 $K$ 위에서 초월적이며, $t' \in K$이거나 $\dfrac{t'}{t} \in K$라 하자. $K(t)$의 어떤 유한 확대 안에 이 방정식의 해가 있으면, $K$의 어떤 유한 확대 안에도 해가 있다.
2. (**로젠리히트의 정리**) $K$의 어떤 리우빌 확대의 어떤 유한 확대 안에 이 방정식의 해가 있으면, $K$의 어떤 유한 확대 안에도 해가 있다. 특히 $K$의 리우빌 확대 안에 해가 있으면 $K$ 위에서 대수적인 해가 있다.
:::

:::english
Differential fields, differential extension fields and $u^{(k)}$ are those of derivations of a ring, Liouvillian extensions are those of the item on Liouvillian extensions, and finite extensions and the total degree have their usual meaning. A finite extension of $K$ is regarded as a differential field with the unique derivation extending that of $K$.

Let $K$ be a differential field of characteristic $0$, $n$ a natural number and $m$ a nonnegative integer. Let $Q \in K[Y_0, \dots, Y_m]$ be $0$ or of total degree less than $n$. Consider the equation
$$
u^n = Q\bigl(u, u', \dots, u^{(m)}\bigr)
$$
for elements $u$ of differential extension fields of $K$. The following hold.

1. (**One step down**) Let $t$ be an element of some differential extension field of $K$ that is transcendental over $K$ and satisfies $t' \in K$ or $\dfrac{t'}{t} \in K$. If some finite extension of $K(t)$ contains a solution of the equation, then so does some finite extension of $K$.
2. (**Rosenlicht's theorem**) If some finite extension of some Liouvillian extension of $K$ contains a solution of the equation, then so does some finite extension of $K$. In particular, if a Liouvillian extension of $K$ contains a solution, then there is a solution that is algebraic over $K$.
:::

## 직관

오른쪽의 차수가 왼쪽보다 작다는 조건은 해의 크기를 묶어 줍니다. $u$가 "무한히 크다면" 왼쪽 $u^n$은 오른쪽의 어떤 항보다도 큽니다. 미분은 크기를 늘리지 않으므로 $u'$, $u''$이 섞여 있어도 사정은 같습니다. 그래서 $u$는 무한히 크지 않고, $t$를 무한대로 보낸 극한값을 갖습니다.

그 극한값은 $t$를 쓰지 않는 원소입니다. 방정식의 계수에도 $t$가 없으므로 극한값도 같은 방정식을 만족합니다. 사다리를 한 칸 내려온 것입니다. 리우빌 확대는 이런 칸이 유한 개인 사다리이므로 바닥까지 내려올 수 있습니다. 내려온 해가 처음의 해와 같은 것은 아닙니다. 해가 하나 더 낮은 곳에 있다는 것만 알게 됩니다.

## 증명

:::idea
$t$가 초월적인 칸에서는 무한대의 값매김을 유한 확대로 늘인 $w$를 쓴다. $w(u) < 0$이면 차수의 조건이 모순을 주므로 $u$는 값매김환의 원소이고, 그 잉여류가 잉여체에서 같은 방정식을 만족한다. 잉여체는 $K$의 유한 확대이다. $t$가 대수적인 칸은 그대로 지나간다.
:::

:::hint
1. $w(u) = \lambda < 0$일 때 $c\,u^{\alpha_0}(u')^{\alpha_1} \cdots$의 값매김을 $\lambda$로 아래에서 어림해 봅시다.
2. 유한 확대의 유한 확대는 유한 확대입니다.
:::

:::proof
**(1)** $M = K(t)$는 $K$ 위의 $t$의 유리함수체이고 $K$의 미분 확대체이다. $L$이 $M$의 유한 확대이고 $u \in L$이 해라 하자. $u = 0$이면 $0 \in K$가 해이므로 끝난다. $u \ne 0$이라 하자.

$a = t'$ 또는 $a = \dfrac{t'}{t}$로 두면 $a \in K$이므로 [[derivations-and-valuations|무한대의 값매김과 미분]]의 설정이 성립한다. 무한대의 값매김 $v$와 $L$에 [[extension-of-a-discrete-valuation-ring|유한 확대로 늘인 이산 값매김환]]의 (2)를 써서 $W$, $\mathfrak{m}_W$, $w$, $k_W$, $\varepsilon : K \to k_W$를 얻는다. $c \in K$, $c \ne 0$이면 $w(c) = 0$이다.

**1단계: $w(u) \ge 0$.** $\lambda = w(u) < 0$이라 하자. [[derivations-and-valuations|무한대의 값매김과 미분]]의 (2)를 되풀이하여 쓰면, 모든 $k \ge 0$에서 $u^{(k)} = 0$이거나 $w(u^{(k)}) \ge \lambda$이다. $Q$의 단항식 하나에 $u, \dots, u^{(m)}$을 대입한 것은 $c \in K$, $c \ne 0$과 $\alpha_0 + \cdots + \alpha_m \le n - 1$인 지수로
$$
c\,u^{\alpha_0}(u')^{\alpha_1} \cdots (u^{(m)})^{\alpha_m}
$$
이고, 이것은 $0$이거나 그 값매김이
$$
\begin{aligned}
(\alpha_0 + \cdots + \alpha_m)\lambda &\ge (n - 1)\lambda \\
&> n\lambda
\end{aligned}
$$
이상이다($\lambda < 0$). 따라서 이것들의 합 $Q(u, \dots, u^{(m)})$은 $0$이거나 값매김이 $n\lambda$보다 크다. 그런데 $u^n \ne 0$이고 $w(u^n) = n\lambda$이므로 등식이 성립할 수 없다. $Q = 0$인 경우에도 $u^n \ne 0$이 모순이다.

**2단계: 잉여체로 줄이기.** 1단계에 의해 $u \in W$이다. $\overline{x} = x + \mathfrak{m}_W$로 쓰자. [[derivations-and-valuations|무한대의 값매김과 미분]]의 (3)에 의해 $W$는 $L$의 미분 부분환이고 $x$를 $\overline{x}$로 보내는 함수 $W \to k_W$는 미분 준동형이므로 $\overline{u^{(k)}} = \overline{u}^{(k)}$이다. $c \in K$이면 $\overline{c} = \varepsilon(c)$이다. 방정식의 양변의 잉여류를 잡으면
$$
\overline{u}^{\,n} = Q^{\varepsilon}\bigl(\overline{u}, \overline{u}', \dots, \overline{u}^{(m)}\bigr)
$$
이다. $Q^{\varepsilon}$은 $Q$의 계수를 $\varepsilon$으로 옮긴 다항식이다.

**3단계: $K$의 확대체로 바꾸기.** $\varepsilon : K \to k_W$는 단사이므로 [[derivations-on-a-rational-function-field|유리함수체의 미분]]의 (2)에 의해, $K$를 부분체로 갖는 체 $F$와 환 동형사상 $g : k_W \to F$로서 모든 $c \in K$에서 $g(\varepsilon(c)) = c$인 것이 있다. $F$에 $g(x)' = g(x')$으로 미분을 옮긴다. $c \in K$이면 $F$에서의 미분은 $g(\varepsilon(c))' = g(\varepsilon(c)') = g(\varepsilon(c')) = c'$이므로 $F$는 $K$의 미분 확대체이다. $k_W$가 $\varepsilon(K)$의 유한 확대이므로 $F$는 $K$의 유한 확대이다([[extension-field|확대체]]의 (5)의 (iii)). 2단계의 등식을 $g$로 옮기면 $g(\overline{u}) \in F$가 처음 방정식의 해이다.

**(2)** $K = K_0 \subseteq K_1 \subseteq \cdots \subseteq K_r$이 리우빌 확대의 탑이고 $K_i = K_{i-1}(t_i)$라 하자. $Q$의 계수는 $K$에 있으므로 모든 $K_i$에 있다. $K_r$의 어떤 유한 확대 안에 해가 있다고 하자. $i = r, r - 1, \dots, 1$의 순서로, $K_i$의 어떤 유한 확대 $F_i$ 안에 해가 있으면 $K_{i-1}$의 어떤 유한 확대 안에도 해가 있다는 것을 보이면 된다.

$t_i$가 $K_{i-1}$ 위에서 대수적이면 $K_i$는 $K_{i-1}$의 유한 확대이고 $F_i$도 $K_{i-1}$의 유한 확대이다([[tower-law|차수의 곱셈 공식]]의 (2)). $F_i$의 미분은 $K_i$의 미분을 늘이고 $K_i$의 미분은 $K_{i-1}$의 미분을 늘이므로, $F_i$의 미분은 $K_{i-1}$의 유한 확대 $F_i$가 갖는 하나뿐인 미분이다. 같은 해를 쓰면 된다.

$t_i$가 $K_{i-1}$ 위에서 초월적이면 $t_i' \in K_{i-1}$이거나 $\dfrac{t_i'}{t_i} \in K_{i-1}$이다. (1)을 $K_{i-1}$과 $t_i$에 쓰면 된다.

끝 문장은 [[liouvillian-extension|리우빌 확대와 리우빌 해]]의 리우빌 확대 $L$ 자신이 $L$의 유한 확대이고, 유한 확대의 원소가 대수적이라는 것([[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (3))에서 나온다.
:::

## 예시와 반례

:::example[$n = 1$과 $n = 2$]
$n = 1$이면 $Q$는 상수 $c \in K$이고 방정식은 $u = c$이므로 해가 처음부터 $K$에 있습니다. $n = 2$이고 $r \in K$일 때 $Q = r - Y_1$을 잡으면 전체 차수가 $1$ 이하이고 방정식은 $u^2 = r - u'$, 곧 $u' + u^2 = r$입니다. $K = \mathbb{C}(z)$, $r = 1$이면 $u = 1$이 해입니다. $u = \dfrac{\exp(2z) - 1}{\exp(2z) + 1}$도 해이지만($u' = 1 - u^2$), 정리가 알려 주는 해는 이 $u$가 아니라 더 낮은 곳에 있는 어떤 해입니다.
:::

:::counterexample[차수가 같아도 되는가: $u = u + u' - \dfrac{1}{z}$]
$K = \mathbb{C}(z)$, $n = 1$, $Q = Y_0 + Y_1 - \dfrac{1}{z}$이라 하면 $Q$의 전체 차수가 $1 = n$입니다. 방정식은 $u' = \dfrac{1}{z}$이라는 것과 같고, 리우빌 확대 $K(t)$, $t' = \dfrac{1}{z}$ 안에 해 $t$가 있습니다. 그런데 $K$의 유한 확대 안에는 해가 없습니다. 해 $u$가 있다면 [[derivation-on-a-finite-extension|유한 확대로 늘인 미분]]의 (4)의 $E$와 $G$에서 $U = \sum_{\sigma \in G} \sigma(u) \in K$이고 $U' = |G| \cdot \dfrac{1}{z}$입니다. $z' = 1$이므로 [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]의 (3)에 의해 $0$이 아닌 $U'$의 $\operatorname{ord}_0$은 $0$ 이상이거나 $-2$ 이하입니다. $-1$은 나올 수 없으므로 모순입니다. 차수의 조건은 1단계에서 $(n - 1)\lambda > n\lambda$로 쓰였습니다.
:::

## 확인 질문

:::check[탑의 어느 칸에서 새 상수가 생겨도 증명이 그대로 되는가?]
그대로 됩니다. [[derivations-and-valuations|무한대의 값매김과 미분]]은 상수에 관한 가정을 하지 않고, $t_i$가 초월적인 상수이면 $a = 0$인 경우에 들어갑니다. 잉여체로 줄이는 일은 이때 $t_i$를 무한대로 보내는 것입니다.
:::

:::check[$u^2 = u\,u' + 1$에 이 정리를 쓸 수 있는가?]
쓸 수 없습니다. $Q = Y_0Y_1 + 1$의 전체 차수가 $2$이고 $n = 2$이므로 가정이 성립하지 않습니다. 정리는 이런 방정식의 해에 대해 아무 말도 하지 않습니다.
:::
