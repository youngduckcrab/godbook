---
title: 지수함수의 값의 합의 켤레들의 곱
title_en: Product of the Conjugates of an Exponential Sum
aliases: [갈루아 군과 함께 움직이는 계수, 지수합의 켤레의 곱, product of conjugate exponential sums, Galois-equivariant coefficients]
kind: lemma
field: number-theory
msc: ["11J81", "12F10"]
level: undergrad
summary: 대수적 수를 계수와 지수로 갖는 지수함수의 값의 합에, 계수와 지수를 갈루아 군으로 함께 옮긴 합들을 모두 곱한다. 지수가 서로 다르면, 곱을 풀어 같은 지수끼리 모은 합은 공집합이 아닌 지수의 집합을 가지며, 그 지수와 계수는 갈루아 군으로 서로 옮겨진다.
requires: [galois-field-for-algebraic-numbers, automorphism-group-of-extension, product-of-finite-sums, lexicographic-order-on-complex-numbers, complex-exponential-function, complex-field, algebraic-integer, integral-domain, number-of-functions, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, transcendence-of-e]
proof: full
sources:
  - ref: popescu-lindemann-weierstrass
    loc: "3절 Lindemann-Weierstrass Theorem, Theorem 3.1 의 증명 (p.11–12), Theorem 3.2 의 증명 (p.14–16)"
    checked: original
    note: "출처는 두 번에 나눈다. Theorem 3.2 의 증명에서 계수만 갈루아 군으로 옮긴 합들을 곱해 계수가 유리수인 경우로 줄이고, Theorem 3.1 의 증명에서 지수만 옮긴 합들을 곱한다. 이 항목은 계수와 지수를 한꺼번에 옮긴 합들을 곱한다. 계수가 모두 0 이 되지는 않는다는 것을 사전식 순서로 가장 큰 지수에서 보이는 것은 출처와 같다. 지수를 옮기는 단계에서 출처는 σ(W) = W 와, 옮긴 지수의 계수도 0 이 아니라는 것을 적는다. 이 항목은 옮긴 지수의 계수가 계수를 옮긴 것과 같다는 것까지 번호의 전단사로 보인다."
  - ref: afp-transcendental-numbers
    loc: "Hermite_Lindemann_aux2 (Hermite_Lindemann.thy:1060–1620), Hermite_Lindemann_aux3 (1623–1684), Hermite_Lindemann_aux4 (1686–2101)"
    checked: original
    note: "형식 증명도 지수를 켤레 전체로 넓히는 단계(aux2), 계수를 유리수에서 정수로 줄이는 단계(aux3), 대수적 수에서 유리수로 줄이는 단계(aux4)를 나누고, aux2 에서는 갈루아 군 대신 근의 치환 전체에 걸쳐 곱한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F = \iota(\mathbb{Q})$이고, $E$는 $\mathbb{C}$ 안에서 $F$에 어떤 다항식의 근을 모두 붙인 체, 곧 [[galois-field-for-algebraic-numbers|유한 개의 대수적 수를 품는 분해체]]의 (2)–(5)의 $E$이며, $G = \operatorname{Aut}(E/F)$라 하자. $\iota$는 [[complex-field|복소수체]], $\operatorname{Aut}(E/F)$와 그 곱은 [[automorphism-group-of-extension|확대의 자기동형군]], $\exp$는 [[complex-exponential-function|복소 지수함수]], 대수적 정수는 [[algebraic-integer|대수적 정수]]의 것이다. 합 $\sum_{x \in T}$와 곱 $\prod_{x \in T}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]과 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이다.

**$G$와 함께 움직이는 함수.** $T$가 $E$의 유한 부분집합이고 $u : T \to E$가 함수라 하자. $u$가 **$G$와 함께 움직인다**는 것은 정확히 모든 $\sigma \in G$와 $x \in T$에서 $\sigma(x) \in T$이고 $u(\sigma(x)) = \sigma(u(x))$일 때이다. 이 이름은 이 사이트가 붙인 것이다.

1. (함께 움직이는 함수의 성질) $u : T \to E$가 $G$와 함께 움직인다고 하자.
   - (i) 모든 $\sigma \in G$에서, $x$에 $\sigma(x)$를 대응시키는 함수 $T \to T$는 전단사이다.
   - (ii) $\prod_{x \in T} u(x) \in F$이다. 모든 $u(x)$가 대수적 정수이면 이 곱은 $\iota(m)$이고 $m$은 정수이다. 여기에 더해 모든 $u(x)$가 $0$이 아니면 $m \ne 0$이다.
   - (iii) $c \in F$이면 $x$에서의 값이 $c\,u(x)$인 함수도 $G$와 함께 움직인다.
2. (켤레들의 곱) $n \ge 1$이고, $\alpha_1, \dots, \alpha_n$이 서로 다른 $E$의 원소이며 $a_1, \dots, a_n$이 $0$이 아닌 $E$의 원소라 하자. 그러면 $E$의 공집합이 아닌 유한 부분집합 $T$와, 값이 모두 $0$이 아니고 $G$와 함께 움직이는 함수 $b : T \to E$가 있어
   $$
   \begin{aligned}
   &\prod_{\sigma \in G} \sum_{i=1}^{n} \sigma(a_i) \exp(\sigma(\alpha_i)) \\
   &\quad = \sum_{x \in T} b(x) \exp(x)
   \end{aligned}
   $$
   이다. 따라서 $\sum_{i=1}^{n} a_i \exp(\alpha_i) = 0$이면 $\sum_{x \in T} b(x) \exp(x) = 0$이다.
:::

:::english
Let $F = \iota(\mathbb{Q})$, let $E$ be a field obtained inside $\mathbb{C}$ by adjoining to $F$ all roots of some polynomial, that is, the $E$ of (2)–(5) of the splitting field containing finitely many algebraic numbers, and let $G = \operatorname{Aut}(E/F)$. $\iota$ is that of the field of complex numbers, $\operatorname{Aut}(E/F)$ and its product are those of the automorphism group of an extension, $\exp$ is the complex exponential function, and algebraic integers are as usual. The sum $\sum_{x \in T}$ and the product $\prod_{x \in T}$ are those over a finite set.

**Functions that move with $G$.** Let $T$ be a finite subset of $E$ and let $u : T \to E$ be a function. We say that $u$ **moves with $G$** exactly when $\sigma(x) \in T$ and $u(\sigma(x)) = \sigma(u(x))$ for all $\sigma \in G$ and $x \in T$. This name is given by this site.

1. (Properties of functions that move with $G$) Let $u : T \to E$ move with $G$.
   - (i) For every $\sigma \in G$, the function $T \to T$ sending $x$ to $\sigma(x)$ is a bijection.
   - (ii) $\prod_{x \in T} u(x) \in F$. If every $u(x)$ is an algebraic integer, then this product is $\iota(m)$ with $m$ an integer. If moreover every $u(x)$ is nonzero, then $m \ne 0$.
   - (iii) If $c \in F$, then the function whose value at $x$ is $c\,u(x)$ also moves with $G$.
2. (Product of conjugates) Let $n \ge 1$, let $\alpha_1, \dots, \alpha_n$ be distinct elements of $E$, and let $a_1, \dots, a_n$ be nonzero elements of $E$. Then there are a nonempty finite subset $T$ of $E$ and a function $b : T \to E$, all of whose values are nonzero and which moves with $G$, such that
   $$
   \begin{aligned}
   &\prod_{\sigma \in G} \sum_{i=1}^{n} \sigma(a_i) \exp(\sigma(\alpha_i)) \\
   &\quad = \sum_{x \in T} b(x) \exp(x) .
   \end{aligned}
   $$
   Hence if $\sum_{i=1}^{n} a_i \exp(\alpha_i) = 0$, then $\sum_{x \in T} b(x) \exp(x) = 0$.
:::

## 직관

$\sum a_i \exp(\alpha_i) = 0$이라는 관계 하나만으로는 $a_i$와 $\alpha_i$의 켤레에 대해 아무것도 알 수 없습니다. 이 등식에 자기동형 $\sigma$를 씌울 수 없기 때문입니다. $\sigma$는 $E$에서만 정의되어 있고 $\exp(\alpha_i)$는 $E$의 원소라는 보장이 없습니다. 있다고 해도 $\sigma$가 극한을 지킨다는 보장이 없습니다.

그래도 $\sigma$를 계수와 지수에 따로 씌운 새 합 $\sum \sigma(a_i) \exp(\sigma(\alpha_i))$는 언제나 만들 수 있습니다. 이 합이 $0$인지는 모릅니다. 하지만 그런 합을 모든 $\sigma$에 걸쳐 곱하면, 인수 하나($\sigma = i_E$)가 처음의 합이므로 처음의 합이 $0$일 때 곱도 $0$입니다. 그리고 곱을 풀어 쓴 식은 대칭을 갖습니다. $G$의 원소로 계수와 지수를 옮기면 항들이 서로 자리만 바꿉니다.

걱정할 것은 하나입니다. 같은 지수끼리 모았더니 계수가 모두 $0$이 되어 버리면 얻는 것이 없습니다. 복소수를 실수부로, 실수부가 같으면 허수부로 견주는 순서에서 가장 큰 지수를 보면 됩니다. 인수마다 가장 큰 지수를 가진 항이 하나뿐이고, 그것들을 고른 곱만이 가장 큰 지수를 만들기 때문에 거기서는 지워지지 않습니다. $\sigma$가 이 순서를 지킬 필요는 없습니다.

## 증명

:::idea
(1)은 번호를 옮겨도 곱이 그대로라는 것이다. (2)는 유한 합들의 곱을 고르는 함수 $s$에 걸친 합으로 풀고, $\tau \in G$가 $s$들 사이에 만드는 전단사로 대칭을 얻으며, 사전식 순서로 가장 큰 지수에서 계수가 $0$이 아님을 본다.
:::

:::hint
$\sigma \in G$마다 항의 번호 $s(\sigma)$를 하나씩 고르는 함수 $s : G \to \{1, \dots, n\}$에 걸친 합으로 곱을 푼다.
:::

:::hint
$\tau \in G$에 대하여 $s'(\rho) = s(\tau^{-1}\rho)$로 두면, $s$의 항의 계수와 지수를 $\tau$로 옮긴 것이 $s'$의 항의 계수와 지수이다.
:::

:::proof
**1의 증명.** (i) $\sigma$는 단사이므로 $T \to T$로 본 함수도 단사이다. $\sigma^{-1} \in G$이므로 $x \in T$이면 $\sigma^{-1}(x) \in T$이고 $\sigma(\sigma^{-1}(x)) = x$이다. 따라서 전사이기도 하다.

(ii) $P = \prod_{x \in T} u(x)$로 두면 $P \in E$이다. $\sigma \in G$는 $\sigma(1) = 1$인 환 준동형이므로 유한집합 위의 곱의 (5)의 (i)과, (i)의 전단사에 쓴 (3)에 의해
$$
\begin{aligned}
\sigma(P) &= \prod_{x \in T} \sigma(u(x)) \\
&= \prod_{x \in T} u(\sigma(x)) = P
\end{aligned}
$$
이다. 유한 개의 대수적 수를 품는 분해체의 (2)의 (iii)에 의해 $P \in F$이다. 모든 $u(x)$가 대수적 정수이면 유한 곱 $P$도 대수적 정수이므로 그 항목의 (4)에 의해 $P = \iota(m)$인 정수 $m$이 있다. 모든 $u(x)$가 $0$이 아니면 $E$가 [[integral-domain|정역]]이므로 $P \ne 0$이고 $m \ne 0$이다.

(iii) $\sigma(c) = c$이므로 $c\,u(\sigma(x)) = \sigma(c)\sigma(u(x)) = \sigma(c\,u(x))$이다.

**2의 증명.** $I = \{1, \dots, n\}$으로 두고, $G$에서 $I$로의 함수 전체의 집합 $I^G$([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]])의 원소 $s$마다
$$
\begin{aligned}
c_s &= \prod_{\sigma \in G} \sigma(a_{s(\sigma)}), \\
d_s &= \sum_{\sigma \in G} \sigma(\alpha_{s(\sigma)})
\end{aligned}
$$
로 둔다. $c_s, d_s \in E$이다. $W = \{d_s : s \in I^G\}$는 $E$의 유한 부분집합이다. $w \in W$마다 $b(w)$를 $d_s = w$인 $s$ 전체에 걸친 $c_s$의 합으로 두면 $b(w) \in E$이다. $T = \{w \in W : b(w) \ne 0\}$으로 두고 $b$를 $T$로 제한한다. [[product-of-finite-sums|유한 합들의 곱의 전개]]의 (5)의 (ii)와 (iii)에 의해 진술의 등식이 성립한다.

**$b$는 $G$와 함께 움직인다.** $\tau \in G$라 하자. $s \in I^G$에 대하여 $\rho \in G$에서의 값이 $s(\tau^{-1}\rho)$인 함수를 $s'$으로 쓴다. $s$에 $s'$을 대응시키는 함수 $I^G \to I^G$는 전단사이다. $\tau^{-1}$로 만든 같은 꼴의 함수가 그 역함수이다. $\sigma$에 $\tau\sigma$를 대응시키는 전단사 $G \to G$로 곱을 옮기면
$$
\begin{aligned}
\tau(c_s) &= \prod_{\sigma \in G} (\tau\sigma)(a_{s(\sigma)}) \\
&= \prod_{\sigma \in G} (\tau\sigma)(a_{s'(\tau\sigma)}) \\
&= \prod_{\rho \in G} \rho(a_{s'(\rho)}) = c_{s'}
\end{aligned}
$$
이고, 합에 대해서도 같은 계산으로 $\tau(d_s) = d_{s'}$이다. $w \in W$라 하자. $w = d_s$이면 $\tau(w) = d_{s'} \in W$이다. $\tau$는 단사이므로 $d_s = w$인 것은 정확히 $d_{s'} = \tau(w)$일 때이고, 따라서 $s$에 $s'$을 대응시키는 함수는 $d_s = w$인 $s$ 전체를 $d_t = \tau(w)$인 $t$ 전체로 보내는 전단사이다. 그러므로 $\tau(b(w))$는 $d_t = \tau(w)$인 $t$ 전체에 걸친 $c_t$의 합, 곧 $b(\tau(w))$이다. $b(w) \ne 0$이면 $\tau(b(w)) \ne 0$이므로, $w \in T$이면 $\tau(w) \in T$이고 $b(\tau(w)) = \tau(b(w))$이다.

**$T$는 공집합이 아니다.** $\prec_{\mathrm{lex}}$를 [[lexicographic-order-on-complex-numbers|복소수의 사전식 순서]]라 하자. $\sigma \in G$는 단사이므로 $\sigma(\alpha_1), \dots, \sigma(\alpha_n)$은 서로 다르다. $n \ge 1$이므로 그 가운데 가장 큰 것이 있고(그 항목의 (3)), 그것을 주는 번호는 하나뿐이다. 이 번호를 $s^*(\sigma)$로 써서 $s^* \in I^G$를 정한다. $s \in I^G$이고 $s \ne s^*$이라 하자. 모든 $\sigma$에서 $\sigma(\alpha_{s(\sigma)}) \preceq_{\mathrm{lex}} \sigma(\alpha_{s^*(\sigma)})$이고, $s(\sigma) \ne s^*(\sigma)$인 $\sigma$에서는 $\prec_{\mathrm{lex}}$가 성립한다. 그런 $\sigma$가 있으므로 그 항목의 (2)의 (iii)에 의해 $d_s \prec_{\mathrm{lex}} d_{s^*}$이고, 특히 $d_s \ne d_{s^*}$이다. 따라서 $d_s = d_{s^*}$인 $s$는 $s^*$뿐이고
$$
b(d_{s^*}) = c_{s^*} = \prod_{\sigma \in G} \sigma(a_{s^*(\sigma)})
$$
이다. $0$이 아닌 수의 유한 곱이므로 $b(d_{s^*}) \ne 0$이고 $d_{s^*} \in T$이다.

끝으로 $\sigma = i_E$인 인수는 $\sum_{i=1}^{n} a_i \exp(\alpha_i)$이므로, 이것이 $0$이면 왼쪽의 곱이 $0$이다.
:::

## 예시와 반례

:::example[지수 0 의 항이 지워지는 곱]
$E = F(\sqrt{2})$이고 $G = \{i_E, \sigma\}$, $\sigma(\sqrt{2}) = -\sqrt{2}$입니다. $\alpha_1 = \sqrt{2}$, $a_1 = 1 + \sqrt{2}$, $\alpha_2 = 0$, $a_2 = 1$이면 켤레들의 곱은
$$
\begin{aligned}
&\bigl((1 + \sqrt{2})\exp(\sqrt{2}) + 1\bigr) \\
&\quad \cdot \bigl((1 - \sqrt{2})\exp(-\sqrt{2}) + 1\bigr) \\
&= (1 + \sqrt{2})\exp(\sqrt{2}) \\
&\quad + (1 - \sqrt{2})\exp(-\sqrt{2}) \\
&\quad + \bigl((1 + \sqrt{2})(1 - \sqrt{2}) + 1\bigr)
\end{aligned}
$$
입니다. 마지막 괄호는 $-1 + 1 = 0$이므로 지수 $0$은 $T$에서 빠지고, $T = \{\sqrt{2}, -\sqrt{2}\}$, $b(\pm\sqrt{2}) = 1 \pm \sqrt{2}$입니다. $\sigma$는 $T$의 두 원소를 맞바꾸고 두 계수도 맞바꿉니다. (1)의 (ii)의 곱은 $(1 + \sqrt{2})(1 - \sqrt{2}) = -1$로 정수입니다.
:::

:::counterexample[같은 지수가 두 번 나와 T 가 비는 예]
$E = F$이고 $\alpha_1 = \alpha_2 = 0$, $a_1 = 1$, $a_2 = -1$로 두어 봅시다. $G = \{i_E\}$이고 곱은 $\exp(0) - \exp(0) = 0$입니다. 증명처럼 같은 지수끼리 모으면 $b(0) = 1 - 1 = 0$이라서 $T = \emptyset$입니다. 가장 큰 지수를 주는 번호가 둘이어서 두 항이 서로 지웠습니다. $\alpha_i$가 서로 다르다는 가정은 이것을 막습니다.
:::

## 확인 질문

:::check[$\sum a_i \exp(\alpha_i) = 0$의 양변에 $\sigma$를 씌워 $\sum \sigma(a_i) \exp(\sigma(\alpha_i)) = 0$을 얻을 수 있는가?]
없습니다. $\sigma$는 $E$의 원소에만 씌울 수 있는데 $\exp(\alpha_i)$는 $E$에 속하지 않을 수 있습니다. 예를 들어 $\alpha_i = 1$이면 $\exp(1) = \iota(e)$는 초월수이고([[transcendence-of-e|e 는 초월수이다]]의 (2)) $E$의 원소는 모두 대수적 수이므로 $\exp(1) \notin E$입니다. 그래서 (2)는 다른 인수들이 $0$이라고 말하지 않고, 곱이 $0$이라고만 말합니다.
:::

:::check[$a_i$와 $\alpha_i$가 모두 유리수를 옮긴 수이고 $E = F$이면 (2)의 $T$와 $b$는 무엇인가?]
$G = \{i_E\}$이므로 곱의 인수는 처음의 합 하나입니다. $s$는 번호 하나를 고르는 것이고, $\alpha_i$가 서로 다르므로 모을 항이 없습니다. $T = \{\alpha_1, \dots, \alpha_n\}$이고 $b(\alpha_i) = a_i$입니다.
:::
