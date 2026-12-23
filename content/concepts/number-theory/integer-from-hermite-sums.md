---
title: 에르미트 합들의 곱에서 나오는 정수
title_en: An Integer from a Product of Hermite Sums
aliases: [갈루아 군과 함께 움직이는 계수의 에르미트 합, integer from Hermite sums]
kind: lemma
field: number-theory
msc: ["11J81"]
level: undergrad
summary: 유한집합의 점마다 그 점에서만 지수가 하나 작은 다항식을 두고, 갈루아 군과 함께 움직이는 계수로 에르미트 합을 결합한다. 이 결합을 (p − 1)! 로 나눈 수들의 곱은 정수이고, 법 p 의 나머지가 드러난다. 그래서 큰 소수 p 에서 결합들의 곱은 0 이 아니고 절댓값이 ((p − 1)!)^N 이상이다.
requires: [galois-field-for-algebraic-numbers, conjugate-product-of-exponential-sums, hermite-sum, divisibility-of-hermite-sums, algebraic-integer, algebraic-integers-form-a-ring, rational-algebraic-integers, complex-field, modulus-of-complex-number, prime-number, euclids-lemma, factorial-from-zero, polynomial-ring, evaluation-homomorphism, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, number-of-elements-is-unique]
proof: full
sources:
  - ref: popescu-lindemann-weierstrass
    loc: "3절 Lindemann-Weierstrass Theorem, Theorem 3.1 의 증명 (p.13–14)"
    checked: original
    note: "출처의 f_{p,j}, U_j(β_j), S_j(p) 가 이 항목의 f_x 를 (p − 1)! 로 나눈 것, D_x, J_x 를 (p − 1)! 로 나눈 것의 부호를 바꾼 것에 해당한다. 출처는 계수가 정수인 경우를 다루고, 충분히 큰 소수에서 S(p) = ∏S_j(p) 가 0 이 아닌 정수라고 결론짓는다. 이 항목은 계수가 갈루아 군과 함께 움직이는 경우로 넓히고, 곱의 법 p 의 나머지로 소수의 조건을 밝혀 적는다."
  - ref: afp-transcendental-numbers
    loc: "Hermite_Lindemann_aux1 의 증명에서 J 를 다루는 단계 (Hermite_Lindemann.thy:298–)"
    checked: original
    note: "형식 증명은 근 α 마다 α 에서만 지수가 p − 1 이고 다른 근에서는 p 인 다항식으로 J α 를 만들고, J α 가 (p − 1)! 의 대수적 정수배이지만 p 의 대수적 정수배는 아님을 보인다. (1)과 같은 단계이고, 계수는 정수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F = \iota(\mathbb{Q})$, $E$, $G = \operatorname{Aut}(E/F)$는 [[galois-field-for-algebraic-numbers|유한 개의 대수적 수를 품는 분해체]]의 (2)–(5)의 것이고, "$G$와 함께 움직인다"는 [[conjugate-product-of-exponential-sums|지수함수의 값의 합의 켤레들의 곱]]의 것이다. $\iota$는 [[complex-field|복소수체]], 대수적 정수는 [[algebraic-integer|대수적 정수]], 에르미트 합 $\mathsf{H}(f; \beta)$는 [[hermite-sum|에르미트 합]], $m!$은 [[factorial-from-zero|0부터의 계승]], 소수는 [[prime-number|소수]], $\mathbb{C}[X]$와 읽는 약속은 [[polynomial-ring|다항식환]]의 것이다. 복소수와 다항식의 자리에 쓴 정수 $q$는 $\iota(q)$를 뜻한다. 유한집합 위의 합과 곱은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]과 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이다.

$T$가 $E$의 공집합이 아닌 유한 부분집합이고 $N = |T|$라 하자([[number-of-elements-is-unique|원소의 개수]]). $b : T \to E$는 $G$와 함께 움직이고, 값이 모두 $0$이 아닌 대수적 정수라 하자. $l$은 모든 $x \in T$에서 $lx$가 대수적 정수인 자연수이고 $p$는 소수라 하자. $x \in T$마다
$$
\begin{aligned}
f_x &= (lX - lx)^{p-1} \\
&\qquad \cdot \prod_{y \in T - \{x\}} (lX - ly)^p, \\
D_x &= \prod_{y \in T - \{x\}} (lx - ly), \\
J_x &= \sum_{y \in T} b(y)\,\mathsf{H}(f_x; y)
\end{aligned}
$$
로 둔다. $N = 1$이면 $f_x = (lX - lx)^{p-1}$이고 $D_x = 1$이다. 다음이 성립한다.

1. (법 $p$ 의 꼴) $x \in T$마다
   $$
   \begin{aligned}
   J_x = (p - 1)!\,\bigl(&l^{p-1} b(x) D_x^p \\
   &+ p\,w_x\bigr)
   \end{aligned}
   $$
   인 대수적 정수 $w_x$가 있다.
2. (갈루아 군의 작용) 모든 $\sigma \in G$와 $x \in T$에서 $J_x \in E$이고 $\sigma(J_x) = J_{\sigma(x)}$, $\sigma(D_x) = D_{\sigma(x)}$이다.
3. (정수) $p$에 상관없이 정해지는 $0$이 아닌 정수 $B$, $D$가 있어 $\prod_{x \in T} b(x) = \iota(B)$, $\prod_{x \in T} D_x = \iota(D)$이다. 또
   $$
   \prod_{x \in T} J_x = \iota\bigl(((p - 1)!)^N\, m\bigr)
   $$
   이고 $p \mid m - l^{N(p-1)} B D^p$인 정수 $m$이 있다.
4. (아래쪽 어림) $l\,|B|\,|D| < p$이면
   $$
   \prod_{x \in T} |J_x| \ge ((p - 1)!)^N
   $$
   이다.
:::

:::english
$F = \iota(\mathbb{Q})$, $E$ and $G = \operatorname{Aut}(E/F)$ are those of (2)–(5) of the splitting field containing finitely many algebraic numbers, and "moves with $G$" is that of the product of the conjugates of an exponential sum. $\iota$ is that of the field of complex numbers, algebraic integers are as usual, $\mathsf{H}(f; \beta)$ is the Hermite sum, $m!$ is the factorial from $0$, prime numbers are as usual, and $\mathbb{C}[X]$ with its reading conventions is that of the polynomial ring. An integer $q$ written in the place of a complex number or a polynomial means $\iota(q)$. Sums and products over finite sets are as usual.

Let $T$ be a nonempty finite subset of $E$ and let $N = |T|$. Let $b : T \to E$ move with $G$ and let all of its values be nonzero algebraic integers. Let $l$ be a natural number such that $lx$ is an algebraic integer for every $x \in T$, and let $p$ be a prime. For each $x \in T$ put
$$
\begin{aligned}
f_x &= (lX - lx)^{p-1} \\
&\qquad \cdot \prod_{y \in T - \{x\}} (lX - ly)^p, \\
D_x &= \prod_{y \in T - \{x\}} (lx - ly), \\
J_x &= \sum_{y \in T} b(y)\,\mathsf{H}(f_x; y) .
\end{aligned}
$$
If $N = 1$, then $f_x = (lX - lx)^{p-1}$ and $D_x = 1$. The following hold.

1. (Form modulo $p$) For each $x \in T$ there is an algebraic integer $w_x$ with
   $$
   \begin{aligned}
   J_x = (p - 1)!\,\bigl(&l^{p-1} b(x) D_x^p \\
   &+ p\,w_x\bigr) .
   \end{aligned}
   $$
2. (Action of the Galois group) For all $\sigma \in G$ and $x \in T$, $J_x \in E$, $\sigma(J_x) = J_{\sigma(x)}$ and $\sigma(D_x) = D_{\sigma(x)}$.
3. (Integers) There are nonzero integers $B$ and $D$, determined independently of $p$, with $\prod_{x \in T} b(x) = \iota(B)$ and $\prod_{x \in T} D_x = \iota(D)$. Moreover, there is an integer $m$ with
   $$
   \prod_{x \in T} J_x = \iota\bigl(((p - 1)!)^N\, m\bigr)
   $$
   and $p \mid m - l^{N(p-1)} B D^p$.
4. (Lower estimate) If $l\,|B|\,|D| < p$, then
   $$
   \prod_{x \in T} |J_x| \ge ((p - 1)!)^N .
   $$
:::

## 직관

점이 $0, 1, \dots, n$이고 계수가 정수일 때는 다항식 하나로 만든 에르미트 합의 결합이 곧바로 정수였습니다. 점과 계수가 대수적 수이면 결합 $J_x$는 대수적 정수의 $(p - 1)!$배일 뿐입니다. $0$이 아닌 대수적 정수는 절댓값이 얼마든지 작을 수 있습니다. $\sqrt{2} - 1$의 거듭제곱이 그렇습니다. 그래서 $J_x$ 하나를 아래에서 어림할 수 없습니다.

해결책은 갈루아 군이 서로 바꾸는 결합들을 모두 곱하는 것입니다. 점 $x$마다 $x$에서만 지수가 $p - 1$인 다항식 $f_x$를 따로 두면, 갈루아 군은 $f_x$들을 서로 바꾸고 따라서 $J_x$들도 서로 바꿉니다. 모든 $x$에 걸쳐 곱하면 군이 바꾸지 못하는 대수적 정수, 곧 정수가 됩니다. $0$이 아닌 정수의 절댓값은 $1$ 이상입니다.

$0$이 아니라는 것은 법 $p$로 봅니다. $J_x/(p - 1)!$은 $p$의 배수를 빼면 $l^{p-1} b(x) D_x^p$이고, 이것들을 곱하면 $l^{N(p-1)} B D^p$입니다. $l$, $B$, $D$는 $p$를 고르기 전에 정해진 정수이므로, 셋을 모두 나누지 않는 큰 소수를 고를 수 있습니다.

## 증명

:::idea
(1)은 점마다 에르미트 합의 나누어떨어짐을 쓴 것이고, (2)는 자기동형이 에르미트 합의 계수와 점을 함께 옮긴다는 것이다. (3)은 함께 움직이는 함수의 곱이 정수라는 것과 (1)을 곱한 것이고, (4)는 유클리드 보조정리이다.
:::

:::hint
$y \ne x$이면 $f_x$는 $(lX - ly)^p$을 인수로 가지므로 $\mathsf{H}(f_x; y)$는 대수적 정수의 $p!$배이다.
:::

:::hint
$\sigma$를 $f_x$의 계수에 씌우면 $f_{\sigma(x)}$이다. $T - \{x\}$를 $\sigma$로 옮기면 $T - \{\sigma(x)\}$이기 때문이다.
:::

:::proof
대수적 정수 전체의 집합을 $A$로 쓴다. $A$는 $1$을 갖는 $\mathbb{C}$의 부분환이다([[algebraic-integers-form-a-ring|대수적 정수의 합과 곱]]의 (2)).

**1의 증명.** $x, y \in T$라 하자. $f_x$에서 $lX - ly$의 거듭제곱인 인수를 뗀 나머지 인수들의 곱을 $g_{x,y}$라 하자. $g_{x,y}$는 $z \in T$에 대한 $lX - lz$ 꼴의 일차식의 거듭제곱의 곱이고 $lz, ly \in A$이므로, [[divisibility-of-hermite-sums|에르미트 합의 나누어떨어짐]]의 (3)의 (ii)에 의해 $g_{x,y}(X + y) \in A[X]$이다. $y = x$이면 $f_x = (lX - lx)^{p-1} g_{x,x}$이고 $g_{x,x}(x) = D_x^p$이므로 그 항목의 (2)에 의해
$$
\begin{aligned}
\mathsf{H}(f_x; x) = (p - 1)!\,\bigl(&l^{p-1} D_x^p \\
&+ p\,v_x\bigr)
\end{aligned}
$$
인 $v_x \in A$가 있다. $y \ne x$이면 $f_x = (lX - ly)^p g_{x,y}$이므로 같은 (2)에 의해 $\mathsf{H}(f_x; y) = (p - 1)!\,p\,v_{x,y}$인 $v_{x,y} \in A$가 있다. 이것들에 $b(y) \in A$를 곱해 더하면
$$
\begin{aligned}
w_x &= b(x)\,v_x \\
&\quad + \sum_{y \in T - \{x\}} b(y)\,v_{x,y} \in A
\end{aligned}
$$
로 진술의 등식이 성립한다.

**2의 증명.** $f_x \in E[X]$이고 $y \in T \subseteq E$이므로 [[hermite-sum|에르미트 합]]의 (6)에 의해 $\mathsf{H}(f_x; y) \in E$이고 $\sigma(\mathsf{H}(f_x; y)) = \mathsf{H}(f_x^{\sigma}; \sigma(y))$이다. 따라서 $J_x \in E$이다. 켤레들의 곱의 (1)의 (i)에 의해 $y$에 $\sigma(y)$를 대응시키는 함수는 전단사 $T \to T$이고, $T - \{x\}$를 $T - \{\sigma(x)\}$로 보낸다. 계수를 $\sigma$로 옮기는 것은 곱을 지키고($1$을 $1$로 보내는 환 준동형이다. [[evaluation-homomorphism|대입 준동형]]의 (3)) $\sigma(l) = l$이므로
$$
\begin{aligned}
f_x^{\sigma} &= (lX - l\sigma(x))^{p-1} \\
&\quad \cdot \prod_{y \in T - \{x\}} (lX - l\sigma(y))^p \\
&= f_{\sigma(x)}
\end{aligned}
$$
이고, 같은 까닭으로 $\sigma(D_x) = D_{\sigma(x)}$이다. $b$가 $G$와 함께 움직이므로
$$
\begin{aligned}
\sigma(J_x) &= \sum_{y \in T} \sigma(b(y))\,\sigma(\mathsf{H}(f_x; y)) \\
&= \sum_{y \in T} b(\sigma(y))\,\mathsf{H}(f_{\sigma(x)}; \sigma(y)) \\
&= J_{\sigma(x)}
\end{aligned}
$$
이다.

**3의 증명.** $b(x)$는 $0$이 아닌 대수적 정수이다. $D_x$는 대수적 정수들의 곱이고, $l \ne 0$이고 $y \ne x$이므로 인수 $l(x - y)$가 모두 $0$이 아니어서 $D_x \ne 0$이다. (2)에 의해 $x$에 $D_x$를 대응시키는 함수도 $G$와 함께 움직인다. 켤레들의 곱의 (1)의 (ii)에 의해 $B$와 $D$가 있고 둘 다 $0$이 아니다. $b$, $T$, $l$만으로 정해지므로 $p$에 상관없다.

(1)의 $w_x$에 대하여 $u_x = l^{p-1} b(x) D_x^p + p\,w_x$로 두면 $u_x \in A$이고 $J_x = (p - 1)!\,u_x$이다. $(p - 1)!$은 $0$이 아닌 정수이므로 (2)에서 $u_x \in E$이고 $\sigma(u_x) = u_{\sigma(x)}$이다. 켤레들의 곱의 (1)의 (ii)에 의해 $\prod_{x \in T} u_x = \iota(m)$인 정수 $m$이 있고, $\prod_{x \in T} J_x = ((p - 1)!)^N \iota(m)$이다. $r, r', w, w' \in A$에 대하여 $(r + p\,w)(r' + p\,w') = r\,r' + p\,(r\,w' + r'\,w + p\,w\,w')$이므로, $T$의 원소를 하나씩 곱해 가는 귀납으로
$$
\iota(m) = \prod_{x \in T} l^{p-1} b(x) D_x^p + p\,v
$$
인 $v \in A$가 있다. 오른쪽의 곱은 $\iota\bigl(l^{N(p-1)} B D^p\bigr)$이다. 따라서 정수 $m - l^{N(p-1)} B D^p$을 $p$로 나눈 몫 $v$가 대수적 정수이고, [[rational-algebraic-integers|유리수인 대수적 정수]]의 (2)에 의해 $p$는 이 정수를 나눈다.

**4의 증명.** $l$, $|B|$, $|D|$는 자연수이고 그 곱이 $p$보다 작으므로 각각 $p$보다 작다. 따라서 $p$는 $l$, $B$, $D$ 가운데 어느 것도 나누지 않고, [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 $l^{N(p-1)} B D^p$도 나누지 않는다. (3)에 의해 $p \nmid m$이고, 특히 $m \ne 0$이므로 $|m| \ge 1$이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (3)과 (5)에 의해 $\prod_{x \in T} |J_x| = ((p - 1)!)^N |m| \ge ((p - 1)!)^N$이다.
:::

## 예시와 반례

:::example[T = {√2, −√2} 와 p = 3]
$E = F(\sqrt{2})$이고 $b(\pm\sqrt{2}) = 1 \pm \sqrt{2}$, $l = 1$로 둡니다. $B = (1 + \sqrt{2})(1 - \sqrt{2}) = -1$이고, $D_{\sqrt{2}} = 2\sqrt{2}$, $D_{-\sqrt{2}} = -2\sqrt{2}$이므로 $D = -8$입니다. $p = 3$이면 $f_{\sqrt{2}} = (X - \sqrt{2})^2 (X + \sqrt{2})^3$이고, 계산하면
$$
\begin{aligned}
J_{\sqrt{2}} &= 976 + 176\sqrt{2}, \\
J_{-\sqrt{2}} &= 976 - 176\sqrt{2}
\end{aligned}
$$
입니다. $2!$로 나눈 수 $488 \pm 88\sqrt{2}$는 정수가 아니지만 그 곱 $m = 222656$은 정수입니다. $l^{N(p-1)} B D^p = -(-8)^3 = 512$이고 $m - 512 = 222144 = 3 \cdot 74048$이므로 (3)의 합동이 맞습니다. (1)도 확인할 수 있습니다. $b(\sqrt{2}) D_{\sqrt{2}}^3 = (1 + \sqrt{2}) \cdot 16\sqrt{2} = 32 + 16\sqrt{2}$이고 $488 + 88\sqrt{2}$와의 차는 $3(152 + 24\sqrt{2})$입니다.
:::

:::counterexample[함께 움직이지 않는 계수에서 곱이 정수가 아닌 예]
같은 $T$와 $l = 1$에서 $b(\sqrt{2}) = 1$, $b(-\sqrt{2}) = 2$로 두면, $\sigma(b(\sqrt{2})) = 1 \ne b(-\sqrt{2})$이므로 $b$는 $G$와 함께 움직이지 않습니다. $p = 2$일 때 $J_{\sqrt{2}} = 26$이고 $J_{-\sqrt{2}} = 34 - 12\sqrt{2}$이며, 곱 $884 - 312\sqrt{2}$는 유리수가 아닙니다. (1)은 이때에도 성립하지만 (2)와 (3)이 깨졌습니다.
:::

## 확인 질문

:::check[$N = 1$이면 (3)은 무엇을 말하는가?]
$T = \{x\}$이면 모든 $\sigma \in G$에서 $\sigma(x) = x$이고 $\sigma(b(x)) = b(x)$이므로 $x \in F$이고 $b(x) = \iota(B)$입니다. $f_x = (lX - lx)^{p-1}$이고 $D = 1$입니다. $\mathsf{H}(f_x; x) = (p - 1)!\,l^{p-1}$이므로 $J_x = (p - 1)!\,l^{p-1} B$이고 $m = l^{p-1} B$입니다. 합동이 아니라 등식입니다.
:::

:::check[$f_x$ 대신 모든 점에서 지수가 $p$인 $\prod_{y \in T} (lX - ly)^p$ 하나를 쓰면 어디에서 막히는가?]
그러면 모든 $y \in T$에서 에르미트 합이 대수적 정수의 $p!$배입니다. 결합을 $(p - 1)!$로 나눈 수는 대수적 정수의 $p$배라는 것만 알 수 있고, $0$이 아니라는 것을 보일 항이 남지 않습니다. 점 하나에서 지수를 $p - 1$로 낮추어야 그 점의 계수 $b(x)$가 법 $p$로 드러납니다.
:::
