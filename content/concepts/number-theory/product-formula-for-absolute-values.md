---
title: 절댓값의 곱 공식
title_en: Product Formula for Absolute Values
aliases: [곱 공식, 유리수체의 곱 공식, product formula, product formula for the rationals]
kind: theorem
field: number-theory
msc: ["11S99", "11A41", "12J10"]
level: undergrad
summary: "0 이 아닌 유리수의 p진 절댓값은 유한 개의 소수를 빼고 모두 1 이고, 1 이 아닌 것들을 보통 절댓값과 모두 곱하면 1 이다. 따라서 보통 절댓값은 p진 절댓값들로 정해지고, 모든 소수에서 p진 절댓값이 1 이하인 유리수는 정수뿐이다. 절댓값을 거듭제곱해 곱할 때는 지수가 모두 같아야만 이런 공식이 된다."
requires: [absolute-value-on-a-field, p-adic-absolute-value, powers-of-an-absolute-value, exponent-of-a-prime-in-a-rational-number, rational-numbers-field, finite-product-of-reals, real-power, finite-set, subset-of-finite-set, prime-number]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "18.1 Global Fields, Lemma 18.1.2, p.181, Example 18.1.3 과 Theorem 18.1.4 (Product Formula), p.182, 증명 p.183"
    checked: original
    note: "출처의 정리는 대역체에서 정규화된 절댓값 전체의 곱이 1 이라는 것이고, 이 항목은 유리수체의 경우이다. 출처는 유리수체로 줄인 뒤 곱셈성으로 소수와 −1 에서만 확인한다. 이 항목은 소수의 거듭제곱의 곱으로 x 를 다시 만들어 증명하고, 그 과정에서 (4)를 얻는다. (2)의 유한성은 Lemma 18.1.2 의 증명 첫머리가 유리수체에서 드는 까닭과 같다. Example 18.1.3 은 이차체에서의 계산 예이다."
  - ref: stein-algebraic-number-theory
    loc: "13.3 Examples of Valuations, Remark 13.3.4, p.143; 18.3 The Adele Ring, Remark 18.3.9, p.190; 20장 Exercises, 연습문제 24, p.211"
    checked: original
    note: "p.143 의 Remark 13.3.4 는 유리함수체의 절댓값을 정의할 때 지수에 기약다항식의 차수를 곱하는 까닭으로 곱 공식을 든다. (6)은 유리수체에서 이처럼 지수를 맞추어야 하는 까닭을 진술한 것이다. Remark 18.3.9 는 하르 측도를 쓰는 다른 증명을 말하고, 연습문제 24 는 유한체 위의 유리함수체에서의 곱 공식이다."
  - ref: mathlib4-p-adic-numbers
    loc: "NumberTheory/NumberField/ProductFormula.lean:99 (prod_abs_eq_one)"
    checked: original
    note: "수체에서의 곱 공식이다. 이 항목은 수체가 유리수체인 경우에 해당한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{Q}$는 [[rational-numbers-field|유리수체]]이고 $|\cdot|_{\infty}$는 그 보통 절댓값([[absolute-value-on-a-field|체 위의 절댓값]]의 (4)), $|\cdot|_p$는 [[prime-number|소수]] $p$의 [[p-adic-absolute-value|p진 절댓값]]이다. 유리수의 열 $x_1, \dots, x_m$의 곱 $x_1 \cdots x_m$은 [[finite-product-of-reals|실수의 유한 곱]]의 것이고, $m = 0$이면 빈 곱 $1$이다. 정수 $k$에 대한 $p^k$는 [[real-power|양수의 실수 거듭제곱]]의 것이고 유리수이다. 유리수에서 $p$의 지수는 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 것이다.

1. (유한 곱의 절댓값) $|\cdot|$이 $\mathbb{Q}$ 위의 절댓값이고 $x_1, \dots, x_m$이 유리수의 열($m \ge 0$)이면 $x_1 \cdots x_m$은 유리수이고
   $$
   |x_1 \cdots x_m| = |x_1| \cdots |x_m|
   $$
   이다.
2. (값이 $1$이 아닌 소수는 유한 개) $x$가 $0$이 아닌 유리수이고 $x = a/b$가 기약분수 꼴이면, $|x|_p \ne 1$인 소수 $p$는 정확히 $a$나 $b$를 나누는 소수이다. 그런 소수 전체의 집합은 유한집합이다.
3. (곱 공식) $x$가 $0$이 아닌 유리수이고, $p_1, \dots, p_s$($s \ge 0$)가 서로 다른 소수의 열로서 $|x|_p \ne 1$인 소수 $p$를 모두 항으로 가지면
   $$
   |x|_{\infty} \cdot \bigl(|x|_{p_1} \cdots |x|_{p_s}\bigr) = 1
   $$
   이다. (2)에 의해 그런 열은 언제나 있고, $|x|_p = 1$인 소수가 항으로 더 있어도 된다.
4. (절댓값에서 수로) $x$와 $p_1, \dots, p_s$가 (3)과 같고 $x$에서 $p_i$의 지수가 $k_i$이면 $|x|_{\infty} = p_1^{k_1} \cdots p_s^{k_s}$이다. 따라서 $0$이 아닌 두 유리수 $x$, $y$에 대하여, 모든 소수 $p$에서 $|x|_p = |y|_p$인 것은 정확히 $x = y$이거나 $x = -y$일 때이다. 특히 모든 소수 $p$에서 $|x|_p = 1$인 유리수 $x$는 $1$과 $-1$뿐이다.
5. (정수) 유리수 $x$가 정수인 것은 정확히 모든 소수 $p$에서 $|x|_p \le 1$일 때이다. 모든 소수 $p$에서 $|x|_p \le 1$이고 $|x|_{\infty} < 1$인 유리수 $x$는 $0$뿐이다.
6. (지수는 모두 같아야 한다) 양의 실수 $c$가 있고 소수 $p$마다 양의 실수 $c_p$가 정해져 있다고 하자. 다음 두 조건은 서로 동치이다. $|\cdot|_{\infty}^{\,c}$과 $|\cdot|_p^{\,c_p}$은 [[powers-of-an-absolute-value|절댓값의 거듭제곱]]의 함수이다.
   - (i) $x$와 $p_1, \dots, p_s$가 (3)과 같을 때마다
     $$
     |x|_{\infty}^{\,c} \cdot \bigl(|x|_{p_1}^{\,c_{p_1}} \cdots |x|_{p_s}^{\,c_{p_s}}\bigr) = 1
     $$
     이다.
   - (ii) 모든 소수 $p$에서 $c_p = c$이다.
:::

:::english
Let $\mathbb{Q}$ be the field of rational numbers, $|\cdot|_{\infty}$ its usual absolute value, and $|\cdot|_p$ the $p$-adic absolute value for a prime $p$. The product $x_1 \cdots x_m$ of a list of rational numbers is a finite product of real numbers, equal to the empty product $1$ if $m = 0$. For an integer $k$, the number $p^k$ is the real power, which is rational. The exponent of $p$ in a rational number is as in the item on that notion.

1. (Absolute value of a finite product) If $|\cdot|$ is an absolute value on $\mathbb{Q}$ and $x_1, \dots, x_m$ ($m \ge 0$) is a list of rational numbers, then $x_1 \cdots x_m$ is rational and $|x_1 \cdots x_m| = |x_1| \cdots |x_m|$.
2. (Only finitely many primes have value different from $1$) If $x$ is a nonzero rational number with $x = a/b$ in lowest terms, the primes $p$ with $|x|_p \ne 1$ are exactly the primes dividing $a$ or $b$. The set of all such primes is finite.
3. (Product formula) If $x$ is a nonzero rational number and $p_1, \dots, p_s$ ($s \ge 0$) is a list of distinct primes containing every prime $p$ with $|x|_p \ne 1$, then
   $$
   |x|_{\infty} \cdot \bigl(|x|_{p_1} \cdots |x|_{p_s}\bigr) = 1.
   $$
   By (2) such a list always exists, and it may contain further primes with $|x|_p = 1$.
4. (From absolute values to the number) If $x$ and $p_1, \dots, p_s$ are as in (3) and $k_i$ is the exponent of $p_i$ in $x$, then $|x|_{\infty} = p_1^{k_1} \cdots p_s^{k_s}$. Hence for nonzero rational numbers $x$ and $y$, we have $|x|_p = |y|_p$ for every prime $p$ if and only if $x = y$ or $x = -y$. In particular the only rational numbers $x$ with $|x|_p = 1$ for every prime $p$ are $1$ and $-1$.
5. (Integers) A rational number $x$ is an integer if and only if $|x|_p \le 1$ for every prime $p$. The only rational number $x$ with $|x|_p \le 1$ for every prime $p$ and $|x|_{\infty} < 1$ is $0$.
6. (All exponents must agree) Let $c$ be a positive real number, and let a positive real number $c_p$ be given for each prime $p$. The following two conditions are equivalent, where $|\cdot|_{\infty}^{\,c}$ and $|\cdot|_p^{\,c_p}$ are the functions in the item on powers of an absolute value.
   - (i) Whenever $x$ and $p_1, \dots, p_s$ are as in (3), we have $|x|_{\infty}^{\,c} \cdot \bigl(|x|_{p_1}^{\,c_{p_1}} \cdots |x|_{p_s}^{\,c_{p_s}}\bigr) = 1$.
   - (ii) $c_p = c$ for every prime $p$.
:::

## 직관

$12 = 2^2 \cdot 3$을 봅시다. 보통 절댓값은 $12$이고, $2$진 절댓값은 $1/4$, $3$진 절댓값은 $1/3$이며, 나머지 소수에서는 모두 $1$입니다. 다 곱하면 $1$입니다. $p$진 절댓값은 수에서 $p$가 차지하는 몫을 뒤집어 적은 것이므로, 모든 소수에 걸쳐 곱하면 수 전체를 뒤집은 것이 되어 보통 절댓값과 상쇄됩니다.

그래서 곱 공식은 소인수분해를 절댓값의 말로 옮긴 것입니다. 절댓값은 소수마다 따로 정의했지만, 하나의 유리수에서 나온 값들은 이 관계로 묶여 있습니다. $0$이 아닌 유리수의 $p$진 절댓값이 모든 소수에서 $1$ 이하이면서 보통 절댓값까지 $1$보다 작을 수는 없습니다. (5)의 둘째 문장이 그 가장 간단한 꼴이고, $0$이 아닌 정수의 보통 절댓값이 $1$ 이상이라는 익숙한 사실과 같은 말입니다.

(6)은 $|p|_p$를 $1/p$로 정한 까닭을 보여 줍니다. $p$진 절댓값을 거듭제곱해도 절댓값이지만, 보통 절댓값과 함께 곱해서 $1$이 되게 하려면 지수를 모두 똑같이 맞추어야 합니다. 보통 절댓값을 그대로 두면 남는 선택은 $|p|_p = 1/p$뿐입니다.

## 증명

:::idea
$x$에서 각 소수의 지수를 읽어 $y = p_1^{k_1} \cdots p_s^{k_s}$를 만듭니다. $x$와 $y$는 모든 $p$진 절댓값이 같으므로 $x/y$와 $y/x$가 모두 정수가 되고, 그래서 $x = y$이거나 $x = -y$입니다. 곱 공식은 여기서 바로 나옵니다.
:::

:::hint
$|x/y|_p = 1$이 모든 소수 $p$에서 성립하면 $x/y$에 대하여 무엇을 알 수 있을까요?
:::

:::hint
(6)에서는 $x$가 소수 하나인 경우만 넣어 보면 됩니다.
:::

:::proof
$|\cdot|_p$의 값의 성질은 [[p-adic-absolute-value|p진 절댓값]]의 것이고, 이 증명에서는 "$p$진 절댓값의 (2)"처럼 줄여 쓴다. 유한 곱의 성질은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다. $x$에서 $p$의 지수가 $k$이면 $|x|_p = p^{-k}$이고, $p > 1$이므로 $|x|_p = 1$인 것은 정확히 $k = 0$일 때이다([[real-power|양수의 실수 거듭제곱]]의 (6)의 (i)).

**(1).** $m$에 대한 귀납으로 보인다. $m = 0$이면 두 곱이 모두 $1$이고 $|1| = 1$이다([[absolute-value-on-a-field|체 위의 절댓값]]의 (1)의 (i)). $m$에서 성립하면 유한 곱의 (1)에 의해 $x_1 \cdots x_{m+1} = (x_1 \cdots x_m)\,x_{m+1}$은 유리수이고
$$
\begin{aligned}
|x_1 \cdots x_{m+1}| &= |x_1 \cdots x_m|\,|x_{m+1}| \\
&= (|x_1| \cdots |x_m|)\,|x_{m+1}| \\
&= |x_1| \cdots |x_{m+1}|
\end{aligned}
$$
이다.

**(2).** $x \ne 0$이므로 $a \ne 0$이다. [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (2)의 (iii)에 의해 $x$에서 $p$의 지수가 $0$이 아닌 것은 정확히 $p \mid a$이거나 $p \mid b$일 때이다. $c$가 자연수이고 $p \mid c$이면 $p$진 절댓값의 (3)의 (ii), (iv)에 의해 $1/c \le |c|_p \le 1/p$이므로 $p \le c$이다. $p \mid a$이면 $p$는 자연수 $|a|_{\infty}$도 나누므로, $|x|_p \ne 1$인 소수는 모두 $N = |a|_{\infty} + b$ 이하이다. 따라서 그런 소수 전체의 집합은 유한집합 $\{1, \dots, N\}$([[finite-set|유한집합과 원소의 개수]]의 (F2))의 부분집합이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다.

**(4)의 첫 문장.** $y = p_1^{k_1} \cdots p_s^{k_s}$로 둔다. 각 $p_i^{k_i}$는 양의 유리수이므로 $y$는 유리수이고, 양수들의 곱이므로 $y > 0$이다(유한 곱의 (1)로 하는 귀납). 모든 소수 $q$에서 $|y|_q = |x|_q$임을 보인다. (1)에 의해 $|y|_q = |p_1^{k_1}|_q \cdots |p_s^{k_s}|_q$이고, $p$진 절댓값의 (2)의 (i)에 의해 $p_i \ne q$이면 $|p_i^{k_i}|_q = 1$, $p_i = q$이면 $|p_i^{k_i}|_q = p_i^{-k_i}$이다.

- $q$가 어느 $p_i$도 아니면 모든 항이 $1$이므로 $|y|_q = 1$이다(유한 곱의 (4)). 가정에 의해 $|x|_q = 1$이다.
- $q = p_i$이면 이런 $i$는 하나뿐이고, $i$번째 항을 떼어 내면(유한 곱의 (6)) 나머지 항은 모두 $1$이므로 $|y|_q = p_i^{-k_i} = |x|_q$이다.

따라서 모든 소수 $q$에서 $|x/y|_q = |y/x|_q = 1$이다. $p$진 절댓값의 (4)의 (i)을 $k = 0$으로 쓰면 $x/y$와 $y/x$는 모든 $R_q$에 들고, [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (7)의 (iv)에 의해 둘 다 정수이다. 두 정수 $u = x/y$, $v = y/x$는 $uv = 1$을 만족하므로 둘 다 $0$이 아니고 $|u|_{\infty} \ge 1$, $|v|_{\infty} \ge 1$이며 $|u|_{\infty}\,|v|_{\infty} = 1$이다. 그래서 $|u|_{\infty} = 1$이고, $y > 0$이므로 $|x|_{\infty} = |y|_{\infty} = y$이다.

**(3).** (2)에 의해 $|x|_p \ne 1$인 소수 전체의 집합은 유한집합이므로 그 원소를 빠짐없이 늘어놓은 서로 다른 소수의 열이 있다. $p_1, \dots, p_s$가 진술의 열이라 하자. $|x|_{p_i} = p_i^{-k_i}$이고 $p_i^{k_i} \cdot p_i^{-k_i} = 1$이다([[real-power|양수의 실수 거듭제곱]]의 (4)의 (ii)). (4)의 첫 문장과 유한 곱의 (3), (4)에 의해
$$
\begin{aligned}
&|x|_{\infty} \cdot \bigl(|x|_{p_1} \cdots |x|_{p_s}\bigr) \\
&\quad = (p_1^{k_1} \cdots p_s^{k_s})(p_1^{-k_1} \cdots p_s^{-k_s}) \\
&\quad = (p_1^{k_1} p_1^{-k_1}) \cdots (p_s^{k_s} p_s^{-k_s}) = 1
\end{aligned}
$$
이다.

**(4)의 나머지.** $x = y$이거나 $x = -y$이면 모든 소수 $p$에서 $|x|_p = |y|_p$이다. 거꾸로 모든 소수 $p$에서 $|x|_p = |y|_p$이면 $z = x/y$는 모든 소수에서 $|z|_p = 1$이다. (3)을 $z$와 빈 열($s = 0$)에 쓰면 $|z|_{\infty} = 1$이므로 $z = 1$이거나 $z = -1$이다. 마지막 문장은 $y = 1$인 경우이다($0$은 $|0|_p = 0 \ne 1$이므로 해당하지 않는다).

**(5).** $p$진 절댓값의 (4)의 (i)을 $k = 0$으로 쓰면 $|x|_p \le 1$인 것은 $x \in R_p$인 것이고, [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (7)의 (iv)에 의해 이것이 모든 소수 $p$에서 성립하는 것은 정확히 $x$가 정수일 때이다. $x \ne 0$이고 모든 소수 $p$에서 $|x|_p \le 1$이면 $x$는 $0$이 아닌 정수이므로 $|x|_{\infty} \ge 1$이다. 따라서 둘째 문장의 $x$는 $0$이고, $0$은 두 조건을 만족한다.

**(6).** (ii)가 성립한다고 하자. 양의 실수의 열 $t_1, \dots, t_m$에 대하여 $(t_1 \cdots t_m)^c = t_1^c \cdots t_m^c$이다([[real-power|양수의 실수 거듭제곱]]의 (4)의 (iv)와 유한 곱의 (1)로 하는 귀납). 그래서 (i)의 왼쪽은 (3)의 왼쪽의 $c$제곱이고, $1^c = 1$이다.

(i)이 성립한다고 하고 $p$를 소수라 하자. $x = p$이면 $|x|_q \ne 1$인 소수 $q$는 $p$뿐이므로 길이 $1$인 열 $p$에 (i)을 쓸 수 있고, $|p|_p = p^{-1}$이므로
$$
p^c \cdot p^{-c_p} = p^{c - c_p} = 1
$$
이다. $p > 1$이므로 $c - c_p = 0$이다([[real-power|양수의 실수 거듭제곱]]의 (6)의 (i)).
:::

## 예시와 반례

:::example[−200/21의 절댓값들]
$x = -200/21$이라 합시다. $200 = 2^3 \cdot 5^2$이고 $21 = 3 \cdot 7$이므로
$$
\begin{gathered}
|x|_{\infty} = \tfrac{200}{21}, \quad |x|_2 = \tfrac{1}{8}, \quad |x|_3 = 3, \\
|x|_5 = \tfrac{1}{25}, \quad |x|_7 = 7
\end{gathered}
$$
이고 그 밖의 소수에서는 값이 $1$입니다. 다섯 값의 곱은 $\dfrac{200}{21} \cdot \dfrac{3 \cdot 7}{8 \cdot 25} = 1$입니다.
:::

:::example[p진 절댓값에서 수를 되찾기]
$|x|_2 = 4$, $|x|_3 = 1/9$이고 다른 모든 소수 $p$에서 $|x|_p = 1$인 유리수 $x$를 찾아봅시다. $x$에서 $2$의 지수는 $-2$이고 $3$의 지수는 $2$이므로 (4)에 의해 $|x|_{\infty} = 2^{-2} \cdot 3^2 = 9/4$입니다. 따라서 $x$는 $9/4$이거나 $-9/4$입니다. 부호는 $p$진 절댓값으로는 알 수 없습니다.
:::

:::counterexample[소수를 빠뜨린 열]
(3)에서 열이 $|x|_p \ne 1$인 소수를 모두 가져야 한다는 조건은 뺄 수 없습니다. $x = -200/21$에 열 $2, 5$만 쓰면 곱은 $\dfrac{200}{21} \cdot \dfrac{1}{8} \cdot \dfrac{1}{25} = \dfrac{1}{21}$입니다.
:::

:::counterexample[한 소수의 지수만 바꾸면]
$|\cdot|_2$ 대신 $|\cdot|_2^{\,2}$을 써도 $\mathbb{Q}$ 위의 절댓값이고 정하는 위상도 같습니다. 그러나 $x = 2$이면 $|2|_{\infty} \cdot |2|_2^{\,2} = 2 \cdot \dfrac{1}{4} = \dfrac{1}{2}$이므로 곱 공식은 깨집니다. $x = 3$처럼 $2$의 지수가 $0$인 수에서는 달라지는 것이 없습니다.
:::

## 확인 질문

:::check[모든 소수 $p$에서 $|x|_p \le 1$이고 $|x|_{\infty} \le 5$인 유리수 $x$는 몇 개일까요?]
(5)에 의해 $x$는 정수이고, 절댓값이 $5$ 이하인 정수는 $-5$부터 $5$까지 $11$개입니다. $p$진 조건을 소수 하나만 빼도 답은 유한 개가 아닙니다. 예컨대 $p = 2$의 조건을 빼면 모든 자연수 $n$에서 $1/2^n$이 나머지 조건을 만족합니다.
:::

:::check[$0$이 아닌 정수 $c$와 서로 다른 소수 $p$, $q$에 대하여 $|c|_p\,|c|_q \ge 1/|c|_{\infty}$임을 곱 공식으로 보여 봅시다.]
$c$를 나누는 소수와 $p$, $q$를 모두 갖는 서로 다른 소수의 열을 잡습니다. (3)에 의해 이 열의 모든 소수에서의 값의 곱은 $1/|c|_{\infty}$입니다. $c$가 정수이므로 각 값은 $1$ 이하이고, 그 곱에서 $p$와 $q$가 아닌 소수의 값을 빼면 곱은 작아지지 않습니다.
:::
