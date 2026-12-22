---
title: 제타 함수의 역수
title_en: Reciprocal of the Zeta Function
aliases: [제타 함수는 실수부가 1 보다 큰 곳에서 0 이 아니다, 뫼비우스 함수의 디리클레 급수, reciprocal of the Riemann zeta function]
kind: theorem
field: number-theory
msc: ["11M06", "11A25"]
level: undergrad
summary: "실수부가 1 보다 큰 모든 s 에서 제타 함수의 값과 뫼비우스 함수의 디리클레 급수의 합을 곱하면 1 이다. 따라서 그 반평면에서 제타 함수는 0 이 아니고, 역수는 뫼비우스 함수의 디리클레 급수의 합이며, 절댓값은 실수부에서의 값의 역수 이상이다."
requires: [arithmetic-function, dirichlet-convolution, mobius-function, dirichlet-series, product-of-dirichlet-series, riemann-zeta-function, complex-number, complex-field, modulus-of-complex-number, sum-of-a-series, sum-of-prime-reciprocals-diverges]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "Theorem 3.2 와 그 증명, pp.6–7; Remark 3.5, Remark 3.6 과 식 (3.7), p.7"
    checked: original
    note: "출처는 Re s > 1 에서 ζ(s) ≠ 0 이라는 것을 오일러 곱과 함께 진술하고, 0 이 아닌 부분곱의 국소적으로 고른 극한이라는 것에 후르비츠 정리를 써서 증명한다. Remark 3.6 은 ζ(s)∏_p(1 − p^{−s}) = 1 이라는 식 (3.7)에서 0 이 아니라는 것이 바로 나온다고 적는다. 이 항목은 소수에 걸친 곱 대신 뫼비우스 함수의 디리클레 급수를 ζ(s) 에 곱하고, 후르비츠 정리를 쓰지 않는다. 출처에는 뫼비우스 함수가 나오지 않는다."
  - ref: hol-light-prime-number-theorem
    loc: "ZETA_NONZERO_LEMMA, pnt.ml:552–561"
    checked: original
    note: "Re s > 1 에서 ζ(s) ≠ 0 이라는 같은 결론을, ∏_{p ≤ n}(1 − p^{−s})·ζ(s) 가 1 로 수렴한다는 정리(EULER_PRODUCT_MULTIPLY)에서 얻는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
뫼비우스 함수 $\mu$는 [[mobius-function|뫼비우스 함수]], 디리클레 급수는 [[dirichlet-series|디리클레 급수]], 제타 함수 $\zeta$는 [[riemann-zeta-function|리만 제타 함수]]의 것이다. $\operatorname{Re}$는 [[complex-number]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $s$를 $1 < \operatorname{Re} s$인 복소수라 하자. 다음이 성립한다.

1. (절대수렴) $1 < c$인 모든 실수 $c$에서 $\sum |\mu(n)|\,n^{-c}$이 수렴하고, $\mu$의 디리클레 급수는 $s$에서 절대수렴한다.
2. (**역수**)
   $$
   \zeta(s) \sum_{n=1}^{\infty} \mu(n)\,n^{-s} = 1
   $$
   이다. 따라서 $\zeta(s) \ne 0$이고
   $$
   \frac{1}{\zeta(s)} = \sum_{n=1}^{\infty} \mu(n)\,n^{-s}
   $$
   이다.
3. (아래로부터의 한계) $u = \operatorname{Re} s$라 하면
   $$
   |\zeta(s)| \ge \frac{1}{\zeta(u)} \ge \frac{u - 1}{u}
   $$
   이고 $\dfrac{u - 1}{u} > 0$이다.
:::

:::english
The Möbius function $\mu$, Dirichlet series and the zeta function $\zeta$ are those of their own entries. $\operatorname{Re}$ and moduli are those of the entries on complex numbers. Let $s$ be a complex number with $1 < \operatorname{Re} s$. The following hold.

1. (Absolute convergence) $\sum |\mu(n)|\,n^{-c}$ converges for every real $c$ with $1 < c$, and the Dirichlet series of $\mu$ converges absolutely at $s$.
2. (**Reciprocal**)
   $$
   \zeta(s) \sum_{n=1}^{\infty} \mu(n)\,n^{-s} = 1.
   $$
   Hence $\zeta(s) \ne 0$ and
   $$
   \frac{1}{\zeta(s)} = \sum_{n=1}^{\infty} \mu(n)\,n^{-s}.
   $$
3. (Lower bound) If $u = \operatorname{Re} s$, then
   $$
   |\zeta(s)| \ge \frac{1}{\zeta(u)} \ge \frac{u - 1}{u}
   $$
   and $\dfrac{u - 1}{u} > 0$.
:::

## 직관

뫼비우스 함수는 $\mathbf{1} \ast \mu = \mathbf{e}$가 되도록 정한 함수입니다. 디리클레 급수를 곱하는 일이 계수의 디리클레 곱에 해당하므로, 계수 쪽의 이 등식은 합 쪽에서 $\zeta(s)$와 $\mu$의 디리클레 급수의 합을 곱하면 $1$이라는 등식이 됩니다. $\mathbf{e}$의 디리클레 급수는 첫 항 $1$만 남기 때문입니다.

곱해서 $1$이 되는 복소수가 있으면 $\zeta(s)$는 $0$일 수 없습니다. 역수를 급수로 적었으므로 $\zeta(s)$가 얼마나 작아질 수 있는지도 (3)처럼 어림할 수 있습니다. 이 아래 한계는 $\operatorname{Re} s$가 $1$로 가까워지면 $0$으로 갑니다. 그래서 (3)만으로는 $\operatorname{Re} s = 1$ 근처에서 $\zeta(s)$가 $0$에서 떨어져 있다고 말할 수 없습니다.

## 증명

"급수 (n)"은 [[dirichlet-series|디리클레 급수]]의, "제타 (n)"은 [[riemann-zeta-function|리만 제타 함수]]의 번호입니다.

:::idea
$|\mu(n)| \le 1$이므로 $\mu$의 디리클레 급수는 $\operatorname{Re} s > 1$에서 절대수렴한다. [[product-of-dirichlet-series|디리클레 급수의 곱]]을 $\mathbf{1}$과 $\mu$에 쓰면 곱은 $\mathbf{1} \ast \mu = \mathbf{e}$의 디리클레 급수의 합 $1$이다.
:::

:::proof
**1의 증명.** [[mobius-function]]의 (4)의 (iii)에 의해 모든 자연수 $n$에서 $|\mu(n)| \le 1$이므로, 급수 (2)를 $A = 1$, $b = 0$으로 쓴다.

**2의 증명.** $c = \operatorname{Re} s$로 두면 $1 < c$이고, 제타 (1)과 (1)에 의해 $\sum |\mathbf{1}(n)|\,n^{-c}$과 $\sum |\mu(n)|\,n^{-c}$이 수렴한다. [[product-of-dirichlet-series|디리클레 급수의 곱]]의 (2)를 $f = \mathbf{1}$, $g = \mu$로 쓰면
$$
\begin{aligned}
&\zeta(s) \sum_{n=1}^{\infty} \mu(n)\,n^{-s} \\
&\quad = \sum_{n=1}^{\infty} (\mathbf{1} \ast \mu)(n)\,n^{-s}
\end{aligned}
$$
이다. [[mobius-function]]의 (1)에 의해 $\mathbf{1} \ast \mu = \mathbf{e}$이고, 급수 (5)에 의해 $\mathbf{e}$의 디리클레 급수의 합은 $1$이다. $0$에 어떤 복소수를 곱해도 $1$이 되지 않으므로 $\zeta(s) \ne 0$이고, 양변에 $1/\zeta(s)$을 곱하면 둘째 등식을 얻는다.

**3의 증명.** 급수 (1)을 $f = \mu$, $c = u$로 쓰고 $|\mu(n)| \le 1$과 [[sum-of-a-series]]의 (4)의 (iii)을 쓰면
$$
\begin{aligned}
\Bigl| \frac{1}{\zeta(s)} \Bigr| &\le \sum_{n=1}^{\infty} |\mu(n)|\,n^{-u} \\
&\le \sum_{n=1}^{\infty} n^{-u} = \zeta(u)
\end{aligned}
$$
이다. 마지막 등식은 제타 (2)이다. $0 < \zeta(u)$이고 $|1/\zeta(s)| = 1/|\zeta(s)|$이므로([[modulus-of-complex-number]]의 (4)) $|\zeta(s)| \ge 1/\zeta(u)$이다. 제타 (3)의 $\zeta(u) \le u/(u - 1)$에서 둘째 부등식이 나오고, $1 < u$이므로 $0 < (u - 1)/u$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$s = 2$에서 처음 몇 항]
$\mu(n)$의 $n = 1, \dots, 10$에서의 값은 $1, -1, -1, 0, -1, 1, -1, 0, 0, 1$입니다. 열째 항까지 더하면
$$
\begin{aligned}
&1 - \tfrac{1}{4} - \tfrac{1}{9} - \tfrac{1}{25} \\
&\quad + \tfrac{1}{36} - \tfrac{1}{49} + \tfrac{1}{100} = 0.6162\ldots
\end{aligned}
$$
이고, $1/\zeta(2) = 0.6079\ldots$입니다. (3)이 말하는 아래 한계는 $u = 2$에서 $(u - 1)/u = \tfrac{1}{2}$입니다.
:::

:::counterexample[$c = 1$에서는 $\sum |\mu(n)|\,n^{-c}$이 발산한다]
$p$가 소수이면 $|\mu(p)| = 1$이므로, $\sum |\mu(n)|\,n^{-1}$의 부분합은 소수의 역수의 부분합 이상입니다. [[sum-of-prime-reciprocals-diverges|소수의 역수의 합은 발산한다]]의 (2)에 의해 소수의 역수의 부분합은 유계가 아니므로 이 급수는 발산합니다. (1)의 $1 < c$를 $1 \le c$로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[(2)에서 $\zeta(s) \ne 0$을 얻는 데 소수를 썼는가?]
증명의 줄에는 소수가 나오지 않습니다. 쓴 것은 $\mathbf{1} \ast \mu = \mathbf{e}$, $|\mu(n)| \le 1$, 디리클레 급수의 곱입니다. $|\mu(n)| \le 1$은 $\mu$의 값을 소인수로 구한 [[mobius-function|뫼비우스 함수]]의 (4)에서 나오므로, 소수는 그 안에 들어 있습니다.
:::

:::check[(3)에서 $s$가 실수 $u$이면 $|\zeta(s)| \ge 1/\zeta(u)$는 새로운 정보를 주는가?]
주지 않습니다. 실수 $u$에서는 $\zeta(u) \ge 1$이므로 $1/\zeta(u) \le 1 \le \zeta(u)$입니다. (3)은 $s$의 허수부가 $0$이 아니어서 $|\zeta(s)|$가 $1$보다 작아질 수 있을 때 쓸모가 있습니다.
:::
