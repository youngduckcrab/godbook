---
title: 덧셈군의 힐베르트의 정리 90
title_en: Additive Hilbert's Theorem 90
aliases: [덧셈군의 힐베르트의 정리 90, 체의 덧셈군의 코호몰로지, 아르틴 슈라이어 확대, additive Hilbert's Theorem 90, Artin–Schreier extension]
kind: theorem
field: field-theory
msc: ["12F10", "12G05"]
level: undergrad
summary: 체의 자기동형의 유한군에 대하여 체의 덧셈군의 코호몰로지는 1차부터 모두 사라진다. 군이 순환군이면 대각합이 0 인 원소는 정확히 σ(y) − y 꼴이고, 표수가 소수 p 이고 위수가 p 이면 체는 X^p − X − a 의 근 하나를 붙인 것이다.
requires: [independence-of-field-automorphisms, field, g-module, group-cochain-complex, cohomology-groups-of-a-group, cyclic-subgroup, algebraic-element-and-minimal-polynomial, splitting-field, first-cohomology-of-a-cyclic-group, order-divides-group-order, frobenius-map, finite-field-examples, gaussian-integers]
sources:
  - ref: lim-cohomology-of-p-adic-fields
    loc: "Proposition 2.13, p.21"
    checked: original
    note: "출처는 유한 갈루아 확대 L/K 와 r > 0 에 대하여 H^r(Gal(L/K), L) = 0 을 정규 기저 정리로 증명한다. (1)의 첫 주장이다. 이 항목은 정규 기저 정리를 쓰지 않고 대각합이 1 인 원소로 코사슬 h 를 직접 적어 증명한다. 이 항목은 (2)와 (3)도 (1)에서 이끌어 낸다."
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Homological/GroupCohomology/Hilbert90.lean:47–48 (파일 머리의 TODO)"
    checked: original
    note: "출처의 머리말은 유한 갈루아 확대에서 1 ≤ n 인 모든 n 에 대하여 Hⁿ(Gal(L/K), L) 이 자명하다는 것을 'Additive Hilbert 90' 이라는 이름으로 적어 둔다. (1)의 이름과 진술을 견주는 데 썼다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$(L, G, k)$가 [[independence-of-field-automorphisms|체의 자기동형의 독립성과 고정체 위의 차수]]의 설정이라 하자. 곧 $L$은 [[field|체]], $G$는 $\operatorname{Aut}(L)$의 유한 부분군, $k = L^G$이고, $\operatorname{Tr}_G(x) = \sum_{\sigma \in G} \sigma(x)$이다. $L$의 덧셈군은 [[g-module|G-가군]]의 (8)의 (ii)의 $G$-가군이다. 코사슬과 $d^n$은 [[group-cochain-complex|군의 코사슬 복합체]]의 것이고 $Z^n(G, L)$과 $H^n(G, L)$은 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이다.

1. (덧셈군의 코호몰로지) $n \ge 1$인 모든 정수 $n$에서 $H^n(G, L) = \{0\}$이다. 더 자세히, $c \in L$이 $\operatorname{Tr}_G(c) = 1$을 만족하고 $f \in Z^n(G, L)$일 때 $h \in C^{n-1}(G, L)$을
   $$
   \begin{aligned}
   &h(g_1, \dots, g_{n-1}) \\
   &\quad = \sum_{x \in G} f(g_1, \dots, g_{n-1}, x) \\
   &\qquad\quad \cdot (g_1 \cdots g_{n-1}x)(c)
   \end{aligned}
   $$
   로 정하면 $d^{n-1}h = (-1)^nf$이다. $n = 1$이면 $h$는 $L$의 원소 $\sum_{x \in G} f(x)\,x(c)$이다.
2. (순환군) $G$가 [[cyclic-subgroup|순환군]]이고 $\sigma$가 그 생성원이라 하자. $x \in L$에 대하여 $\operatorname{Tr}_G(x) = 0$인 것은 정확히 $x = \sigma(y) - y$인 $y \in L$이 있을 때이다. 그런 $y$ 하나를 $y_0$이라 하면, 그런 $y$ 전체는 $y_0 + k$이다.
3. (표수와 위수가 같은 소수일 때) $p$가 소수이고 $\operatorname{char} L = p$, $|G| = p$라 하자. $\sigma$가 $i_L$이 아닌 $G$의 원소이면 $\sigma(\alpha) = \alpha + 1$인 $\alpha \in L$이 있다. 그런 $\alpha$마다 $a = \alpha^p - \alpha$는 $k$의 원소이고 $L = k(\alpha)$이며, $X^p - X - a$는 $\alpha$의 $k$ 위의 [[algebraic-element-and-minimal-polynomial|최소다항식]]이고 $L$ 안의 근은 $\alpha + i \cdot 1$($0 \le i \le p - 1$)의 $p$개이다. $L$은 $k$ 위에서 $X^p - X - a$의 [[splitting-field|분해체]]이다.
:::

:::english
Let $(L, G, k)$ be the setting of the entry on independence of field automorphisms: $L$ is a field, $G$ is a finite subgroup of $\operatorname{Aut}(L)$, $k = L^G$, and $\operatorname{Tr}_G(x) = \sum_{\sigma \in G} \sigma(x)$. The additive group of $L$ is the $G$-module of (8)(ii) of the entry on $G$-modules. Cochains and $d^n$ are those of the entry on the cochain complex, and $Z^n(G, L)$ and $H^n(G, L)$ are those of the entry on cohomology groups.

1. (Cohomology of the additive group) $H^n(G, L) = \{0\}$ for every integer $n \ge 1$. More precisely, if $c \in L$ satisfies $\operatorname{Tr}_G(c) = 1$, $f \in Z^n(G, L)$, and $h \in C^{n-1}(G, L)$ is defined by
   $$
   \begin{aligned}
   &h(g_1, \dots, g_{n-1}) \\
   &\quad = \sum_{x \in G} f(g_1, \dots, g_{n-1}, x) \\
   &\qquad\quad \cdot (g_1 \cdots g_{n-1}x)(c),
   \end{aligned}
   $$
   then $d^{n-1}h = (-1)^nf$. For $n = 1$, $h$ is the element $\sum_{x \in G} f(x)\,x(c)$ of $L$.
2. (Cyclic groups) Let $G$ be cyclic with generator $\sigma$. For $x \in L$ we have $\operatorname{Tr}_G(x) = 0$ exactly when there is $y \in L$ with $x = \sigma(y) - y$. If $y_0$ is one such $y$, then the set of all such $y$ is $y_0 + k$.
3. (When the characteristic and the order are the same prime) Let $p$ be a prime with $\operatorname{char} L = p$ and $|G| = p$. If $\sigma \in G$ is not $i_L$, then there is $\alpha \in L$ with $\sigma(\alpha) = \alpha + 1$. For each such $\alpha$, the element $a = \alpha^p - \alpha$ lies in $k$, $L = k(\alpha)$, and $X^p - X - a$ is the minimal polynomial of $\alpha$ over $k$; its roots in $L$ are the $p$ elements $\alpha + i \cdot 1$ with $0 \le i \le p - 1$. $L$ is a splitting field of $X^p - X - a$ over $k$.
:::

## 직관

유한군의 위수로 나눌 수 있으면 평균을 내어 코사이클을 코경계로 적을 수 있습니다. 체의 표수가 위수를 나누면 이 방법이 막힙니다. 체의 덧셈군에서는 나눗셈 대신 무게를 줍니다. 대각합이 $1$인 원소 $c$를 하나 잡고 $x \in G$마다 무게 $x(c)$를 주면, 무게를 모두 더한 것이 $1$입니다. 똑같은 무게 $1/|G|$를 쓰는 것이 보통의 평균이고, 표수 때문에 그것이 안 될 때에도 이런 $c$는 언제나 있습니다.

(3)은 곱셈의 경우와 짝을 이룹니다. $\sigma(\alpha) = \zeta\alpha$인 $\alpha$를 찾으면 $\alpha^n$이 $k$에 들어가듯이, $\sigma(\alpha) = \alpha + 1$인 $\alpha$를 찾으면 $\alpha^p - \alpha$가 $k$에 들어갑니다. 표수가 $p$일 때 $1$의 $p$제곱근은 $1$뿐이므로 앞의 방법은 쓸 수 없고, 뒤의 방법이 그 자리를 채웁니다.

## 증명

:::idea
코사이클의 등식에 $(g_1, \dots, g_n, x)$를 넣고 $(g_1 \cdots g_nx)(c)$를 곱해 $x$에 대하여 더한다. (2)는 순환군의 1차 코호몰로지에 (1)을 넣은 것이고, (3)은 $\operatorname{Tr}_G(1) = 0$이라는 데서 나온다.
:::

:::hint
끝에서 둘째 항에서는 $x$를 $g_nx$로 바꾸고, 마지막 항에서는 $\sum_{x} (g_1 \cdots g_nx)(c) = 1$을 쓴다.
:::

:::proof
**(1)** 체의 자기동형의 독립성과 고정체 위의 차수의 (3)에 의해 $\operatorname{Tr}_G(c) = 1$인 $c$가 있다. $g_1, \dots, g_n, x \in G$이고 $w_x = (g_1 \cdots g_nx)(c)$라 하자. $(d^nf)(g_1, \dots, g_n, x) = 0$은
$$
\begin{aligned}
&g_1\,f(g_2, \dots, g_n, x) \\
&\quad + \sum_{i=1}^{n-1} (-1)^if(\dots, g_ig_{i+1}, \dots, x) \\
&\quad + (-1)^nf(g_1, \dots, g_{n-1}, g_nx) \\
&\quad + (-1)^{n+1}f(g_1, \dots, g_n) = 0
\end{aligned}
$$
이다. $w_x$를 곱하고 $x \in G$에 대하여 더한다. $w_x = g_1\bigl((g_2 \cdots g_nx)(c)\bigr)$이므로 첫 항은 $g_1h(g_2, \dots, g_n)$이 된다. $1 \le i \le n - 1$인 항에서는 $g_ig_{i+1}$을 한 자리로 묶어도 곱 $g_1 \cdots g_nx$가 그대로이므로 $(-1)^ih(\dots, g_ig_{i+1}, \dots)$이 된다. 셋째 줄에서는 $x$를 $g_nx$로 보내는 함수가 $G$의 전단사이므로 $(-1)^nh(g_1, \dots, g_{n-1})$이 된다. 여기까지를 더한 것이 $(d^{n-1}h)(g_1, \dots, g_n)$이다. 마지막 줄에서는
$$
\sum_{x \in G} w_x = (g_1 \cdots g_n)\bigl(\operatorname{Tr}_G(c)\bigr) = 1
$$
이므로 $(-1)^{n+1}f(g_1, \dots, g_n)$이 된다. 따라서 $d^{n-1}h = (-1)^nf$이다. $(-1)^nh$의 코경계가 $f$이므로 $[f] = 0$이다.

**(2)** $\operatorname{Tr}_G$는 $G$-가군 $L$의 노름 사상이다. [[first-cohomology-of-a-cyclic-group|순환군의 1차 코호몰로지]]의 (1)에 의해 $H^1(G, L)$은 $\operatorname{Ker} \operatorname{Tr}_G$를 $\{\sigma(y) - y : y \in L\}$로 나눈 몫군과 동형이고, (1)에 의해 원소가 하나이다. $\sigma(y) - y = \sigma(y_0) - y_0$인 것은 정확히 $\sigma(y - y_0) = y - y_0$일 때, 곧 $y - y_0 \in k$일 때이다.

**(3)** $|G|$가 소수이므로 [[order-divides-group-order|원소의 위수와 군의 위수]]에 의해 $\sigma$의 위수는 $p$이고 $\sigma$는 $G$를 생성한다. $\operatorname{Tr}_G(1) = p \cdot 1 = 0$이므로 (2)에 의해 $1 = \sigma(\alpha) - \alpha$인 $\alpha \in L$이 있다.

그런 $\alpha$를 잡자. [[frobenius-map|프로베니우스 사상]]의 (1)에 의해 $(\alpha + 1)^p = \alpha^p + 1$이므로
$$
\begin{aligned}
\sigma(\alpha^p - \alpha) &= (\alpha + 1)^p - (\alpha + 1) \\
&= \alpha^p - \alpha
\end{aligned}
$$
이고 $a \in L^G = k$이다. $\sigma^i(\alpha) = \alpha + i \cdot 1$이고 $1 \le i \le p - 1$이면 $i \cdot 1 \ne 0$이므로, 체의 자기동형의 독립성과 고정체 위의 차수의 (2)의 (iii)에 의해 $L = k(\alpha)$이다. 같은 항목의 (2)의 (i)에 의해 $\alpha$의 $k$ 위의 최소다항식 $m$의 차수는 $[L : k] = p$이다. $X^p - X - a$는 차수가 $p$인 모닉 다항식이고 $\alpha$를 근으로 가지므로 $m$과 같다. $m$의 계수가 $k$에 속하므로 $\sigma^i(\alpha) = \alpha + i \cdot 1$은 모두 $m$의 근이고, $0 \le i \le p - 1$에서 서로 다른 $p$개이므로 이것이 근 전체이다. 분해체의 (4)에 의해 $m$은 $L$에서 분해되고, $L = k(\alpha)$이므로 $k$와 $\alpha$를 포함하는 $L$의 부분체는 $L$뿐이다. 따라서 $L$은 $m$의 분해체이다.
:::

## 예시와 반례

:::example[순허수]
$L = \mathbb{C}$이고 $\sigma$가 켤레복소수이면 $\operatorname{Tr}_G(z) = z + \overline{z}$가 $0$인 것은 $z$가 $ti$($t$는 실수) 꼴일 때입니다. $y = -\tfrac{t}{2}i$이면 $\overline{y} - y = ti$입니다. $y$에 실수를 더해도 됩니다.
:::

:::example[원소가 4 개인 체와 9 개인 체]
$L = \{0, 1, \omega, \omega + 1\}$, $\omega^2 = \omega + 1$이고 $\sigma$가 제곱하는 함수이면 $\sigma(\omega) = \omega + 1$입니다. (3)에서 $\alpha = \omega$이고 $a = \omega^2 - \omega = 1$이므로 $L$은 $X^2 - X - 1$의 분해체입니다. [[finite-field-examples|유한체의 예]]의 (1)의 원소가 $9$개인 체에서는 $p = 3$이지만 $|G| = 2$이므로 (3)을 쓸 수 없습니다. 그래도 (2)는 성립합니다. $\sigma(a + b\alpha) = a - b\alpha$이므로 대각합이 $0$인 원소는 $b\alpha$ 셋이고, $\sigma(b\alpha) - b\alpha = -2b\alpha = b\alpha$입니다.
:::

:::counterexample[체를 정수환으로 바꾸면]
(1)은 대각합이 $1$인 원소에 기댑니다. $G = \{e, \sigma\}$가 [[gaussian-integers|가우스 정수]]의 환 $\mathbb{Z}[i]$에 켤레로 작용한다고 합시다. $a + bi$의 대각합은 $2a$이므로 $1$이 아닙니다. $i + \overline{i} = 0$이지만 $\overline{y} - y = -2bi$($y = a + bi$)이므로 $i$는 이 꼴이 아닙니다. 따라서 $H^1(G, \mathbb{Z}[i]) \ne \{0\}$입니다.
:::

:::counterexample[표수가 p 가 아닐 때의 (3)]
(3)에서 $\operatorname{char} L = p$라는 가정을 뺄 수 없습니다. $L = \mathbb{C}$이고 $\sigma$가 켤레복소수이면 $|G| = 2$이지만 $\overline{\alpha} = \alpha + 1$인 복소수는 없습니다. 양쪽의 실수부를 견주면 $0 = 1$이 됩니다. $\operatorname{Tr}_G(1) = 2 \ne 0$인 것과 맞습니다.
:::

## 확인 질문

:::check[$n = 0$에서도 $H^n(G, L) = \{0\}$인가?]
아닙니다. $H^0(G, L) \cong L^G = k$이고 $k$는 체이므로 $0$과 $1$이 있습니다.
:::

:::check[(3)에서 $\alpha$ 대신 $\alpha + b$($b \in k$)를 쓰면 $a$는 어떻게 바뀌는가?]
$\sigma(\alpha + b) = \alpha + b + 1$이므로 써도 되고, $a$는 $a + b^p - b$로 바뀝니다.
:::
