---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-16
---

:::exercise[열다섯 번째 원분다항식]
$\mathbb{C}[X]$에서 계산한다.

1. $\operatorname{Div}(15) = \{1, 3, 5, 15\}$임을 써서 $X^{15} - 1 = (X^5 - 1)\,\Phi_3\,\Phi_{15}$임을 보여라.
2. $X^{15} - 1 = (X^5 - 1)(X^{10} + X^5 + 1)$임을 보이고, 이것과 1에서 $\Phi_3\,\Phi_{15} = X^{10} + X^5 + 1$을 이끌어라.
3. $\Phi_{15}$를 구하라. 그 차수가 $\varphi(15)$와 같은지 확인하라.
:::

:::solution
[[cyclotomic-polynomial|원분다항식]]의 (4)의 (ii)에 의해 모든 자연수 $n$에서 $\mathbb{C}[X]$에서
$$
X^n - 1 = \prod_{d \in \operatorname{Div}(n)} \Phi_d
$$
이다. [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $\mathbb{C}[X]$는 정역이므로 [[integral-domain|정역]]의 (1)의 소거법칙을 쓸 수 있다.

1. $15$의 양의 약수는 $1, 3, 5, 15$이고 $5$의 양의 약수는 $1, 5$이므로 $\operatorname{Div}(5) = \{1, 5\} \subseteq \operatorname{Div}(15)$이고 $\operatorname{Div}(15) - \operatorname{Div}(5) = \{3, 15\}$이다. [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (6)의 (ii)를 $A = \operatorname{Div}(15)$, $E = \operatorname{Div}(5)$에 쓰면
   $$
   \begin{aligned}
   X^{15} - 1 &= \Bigl(\prod_{d \in \operatorname{Div}(5)} \Phi_d\Bigr) \\
   &\quad \cdot \prod_{d \in \{3, 15\}} \Phi_d
   \end{aligned}
   $$
   이다. 앞의 곱은 위 등식을 $n = 5$에 쓴 것이므로 $X^5 - 1$이다. 뒤의 곱은 같은 항목의 (6)의 (iii)을 $t = 15$에 쓰고 (1)의 (iii)을 $\{3\}$에 쓰면 $\Phi_3\,\Phi_{15}$이다. 따라서 $X^{15} - 1 = (X^5 - 1)\,\Phi_3\,\Phi_{15}$이다.

2. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (11)의 (i)을 $x = X^5$, $q = 3$에 쓰면 $(X^5 - 1)\bigl(1 + X^5 + (X^5)^2\bigr) = (X^5)^3 - 1$이다. 같은 항목의 (6)의 (iii)에 의해 $(X^5)^2 = X^{10}$, $(X^5)^3 = X^{15}$이므로 $X^{15} - 1 = (X^5 - 1)(X^{10} + X^5 + 1)$이다.

   1과 비교하면 $(X^5 - 1)\,\Phi_3\,\Phi_{15} = (X^5 - 1)(X^{10} + X^5 + 1)$이다. $X^5 - 1$은 차수가 $5$인 모닉 다항식이므로 영다항식이 아니고, 소거법칙에 의해 $\Phi_3\,\Phi_{15} = X^{10} + X^5 + 1$이다.

3. $g = X^8 - X^7 + X^5 - X^4 + X^3 - X + 1$로 두자. $\Phi_3 = X^2 + X + 1$이고(원분다항식의 (5)를 $p = 3$에 쓴 것) $(X^2 + X + 1)\,g$를 차수별로 모으면
   $$
   \begin{aligned}
   X^2 g &= X^{10} - X^9 + X^7 - X^6 \\
   &\quad + X^5 - X^3 + X^2, \\
   X g &= X^9 - X^8 + X^6 - X^5 \\
   &\quad + X^4 - X^2 + X, \\
   g &= X^8 - X^7 + X^5 - X^4 \\
   &\quad + X^3 - X + 1
   \end{aligned}
   $$
   의 합이다. $X^9$, $X^8$, $X^7$, $X^6$, $X^4$, $X^3$, $X^2$, $X$의 계수는 각각 서로 지워져 $0$이 되고, $X^5$의 계수는 $1 - 1 + 1 = 1$이므로 $\Phi_3\,g = X^{10} + X^5 + 1$이다. 2와 비교하면 $\Phi_3\,\Phi_{15} = \Phi_3\,g$이고, $\Phi_3 \ne 0$이므로 소거법칙에 의해
   $$
   \begin{aligned}
   \Phi_{15} &= X^8 - X^7 + X^5 \\
   &\quad - X^4 + X^3 - X + 1
   \end{aligned}
   $$
   이다. 이 다항식의 차수는 $8$이다. 한편 $\gcd(3, 5) = 1$이므로 [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)과 [[euler-phi-of-prime-power|소수의 거듭제곱에서 오일러 피 함수]]의 (3)에 의해 $\varphi(15) = \varphi(3)\varphi(5) = 2 \cdot 4 = 8$이다. 원분다항식의 (2)가 말하는 차수 $\varphi(15)$와 맞는다.
:::

:::exercise[소수의 제곱 번째 원분다항식]
$p$가 소수이면 $\mathbb{C}[X]$에서
$$
\Phi_{p^2} = \sum_{k=0}^{p-1} X^{pk}
$$
임을 보여라. 또 이 다항식의 차수가 $\varphi(p^2)$와 같음을 확인하라.
:::

:::solution
[[divisor-pairs|약수의 쌍]]의 (1)의 (iii)을 $k = 2$에 쓰면 $\operatorname{Div}(p^2) - \{1\} = \{p, p^2\}$이므로 $\operatorname{Div}(p^2) = \{1, p, p^2\}$이다. 같은 항목의 (1)의 (ii)에 의해 $\operatorname{Div}(p) = \{1, p\}$이다.

[[cyclotomic-polynomial|원분다항식]]의 (4)의 (ii)를 $n = p^2$에 쓰고, [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (6)의 (iii)을 $t = p^2$에 쓰면
$$
\begin{aligned}
X^{p^2} - 1 &= \Bigl(\prod_{d \in \{1, p\}} \Phi_d\Bigr)\,\Phi_{p^2} \\
&= (X^p - 1)\,\Phi_{p^2}
\end{aligned}
$$
이다. 둘째 등식은 원분다항식의 (4)의 (ii)를 $n = p$에 쓴 것이다.

한편 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (11)의 (i)을 $x = X^p$, $q = p$에 쓰고 같은 항목의 (6)의 (iii)으로 $(X^p)^k = X^{pk}$, $(X^p)^p = X^{p^2}$이라 쓰면
$$
(X^p - 1) \sum_{k=0}^{p-1} X^{pk} = X^{p^2} - 1
$$
이다. 두 식에서 $(X^p - 1)\,\Phi_{p^2} = (X^p - 1)\sum_{k=0}^{p-1} X^{pk}$이다. $X^p - 1$은 차수가 $p$인 모닉 다항식이므로 영다항식이 아니고, [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $\mathbb{C}[X]$는 정역이므로 [[integral-domain|정역]]의 (1)의 소거법칙에 의해 $\Phi_{p^2} = \sum_{k=0}^{p-1} X^{pk}$이다.

이 합에서 지수 $pk$($0 \le k \le p - 1$)는 서로 다르고 가장 큰 것은 $p(p - 1)$이며 그 계수는 $1$이므로, 차수는 $p(p - 1)$이다. [[euler-phi-of-prime-power|소수의 거듭제곱에서 오일러 피 함수]]의 (3)에 의해 $\varphi(p^2) = p(p - 1)$이므로 원분다항식의 (2)와 맞는다. 예컨대 $p = 2$이면 $\Phi_4 = 1 + X^2$이고, $p = 3$이면 $\Phi_9 = 1 + X^3 + X^6$이다.
:::

:::exercise[원분다항식의 상수항]
모든 자연수 $n$에서 $\Phi_n(0)$을 구하라. 곧 $\Phi_1(0) = -1$이고 $n \ge 2$이면 $\Phi_n(0) = 1$임을 보여라.
:::

:::solution
$\Phi_1 = X - 1$이므로([[cyclotomic-polynomial|원분다항식]]의 (5)) [[evaluation-homomorphism|대입 준동형]]의 (1)에 의해 $\Phi_1(0) = 0 - 1 = -1$이다.

$n \ge 2$에서 $\Phi_n(0) = 1$임을 $n$에 대한 강한 귀납법으로 보인다. $n \ge 2$이고, $2 \le d < n$인 모든 자연수 $d$에서 $\Phi_d(0) = 1$이라 하자($n = 2$이면 이 가정은 빈 말이다).

원분다항식의 (4)의 (ii)에 의해 $X^n - 1 = \prod_{d \in \operatorname{Div}(n)} \Phi_d$이다. 대입 준동형의 (2)에 의해 $0$에서의 대입은 $1$을 $1$로 보내는 환 준동형 $\mathbb{C}[X] \to \mathbb{C}$이므로, [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (5)의 (i)에 의해
$$
\begin{aligned}
-1 &= (X^n - 1)(0) \\
&= \prod_{d \in \operatorname{Div}(n)} \Phi_d(0)
\end{aligned}
$$
이다. 첫째 등식은 대입 준동형의 (1)과 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (v)에 의해 $0^n - 1 = -1$인 것이다. $n \ge 2$이므로 $1 \ne n$이고 $1, n \in \operatorname{Div}(n)$이다. 곱의 (6)의 (iii)을 $t = n$에, 다시 $t = 1$에 쓰면
$$
\begin{aligned}
-1 &= \Bigl(\prod_{d \in D} \Phi_d(0)\Bigr) \\
&\quad \cdot \Phi_1(0)\,\Phi_n(0)
\end{aligned}
$$
이다. 여기서 $D = \operatorname{Div}(n) - \{1, n\}$이다. $D$의 원소 $d$는 $2 \le d < n$이므로 귀납 가정에 의해 $\Phi_d(0) = 1$이고, 곱의 (4)의 (ii)에 의해 $D$ 위의 곱은 $1$이다. 따라서 $-1 = (-1)\,\Phi_n(0)$이고, 양변에 $-1$을 곱하면 $\Phi_n(0) = 1$이다.

예컨대 $\Phi_2 = X + 1$, 문제 1의 $\Phi_{15}$, 문제 2의 $\Phi_{p^2}$의 상수항은 모두 $1$이다.
:::

:::exercise[X¹² − 1 과 X¹⁸ − 1 에 공통인 기약 인수]
$\iota(\mathbb{Q})[X]$에서 $X^{12} - 1$과 $X^{18} - 1$을 둘 다 나누는 $\iota(\mathbb{Q})$ 위의 모닉 기약 다항식을 모두 구하고, 그것들의 곱이 $X^6 - 1$임을 보여라.
:::

:::solution
$12$와 $18$은 모두 $36$을 나누므로 $\operatorname{Div}(12) \cup \operatorname{Div}(18) \subseteq \operatorname{Div}(36)$이다. 차례로 적으면
$$
\begin{aligned}
\operatorname{Div}(12) &= \{1, 2, 3, 4, 6, 12\}, \\
\operatorname{Div}(18) &= \{1, 2, 3, 6, 9, 18\}
\end{aligned}
$$
이고, 그 교집합은 $\{1, 2, 3, 6\} = \operatorname{Div}(6)$이다.

$h$가 $\iota(\mathbb{Q})$ 위의 모닉 기약 다항식으로서 두 다항식을 모두 나눈다고 하자. [[factorization-of-x-to-the-n-minus-one|X^n − 1 의 기약 분해]]의 (1)을 $n = 12$와 $n = 18$에 쓰면 $h = \Phi_d$인 $d \in \operatorname{Div}(12)$와 $h = \Phi_{d'}$인 $d' \in \operatorname{Div}(18)$이 있다. $d$와 $d'$은 둘 다 $\operatorname{Div}(36)$의 원소이고 $\Phi_d = \Phi_{d'}$이므로, 같은 항목의 (1)을 $n = 36$에 쓰면 $d = d'$이다. 따라서 $d \in \operatorname{Div}(12) \cap \operatorname{Div}(18) = \{1, 2, 3, 6\}$이고, $h$는 $\Phi_1$, $\Phi_2$, $\Phi_3$, $\Phi_6$ 가운데 하나이다.

거꾸로 $d \in \{1, 2, 3, 6\}$이면 $d \in \operatorname{Div}(12)$이고 $d \in \operatorname{Div}(18)$이므로, X^n − 1 의 기약 분해의 (1)에 의해 $\Phi_d$는 $\iota(\mathbb{Q})$ 위의 모닉 기약 다항식으로서 $X^{12} - 1$과 $X^{18} - 1$을 둘 다 나눈다. 또 같은 (1)을 $n = 6$에 쓰면 이 넷은 서로 다르다.

따라서 구하는 다항식은
$$
\begin{aligned}
\Phi_1 &= X - 1, \\
\Phi_2 &= X + 1, \\
\Phi_3 &= X^2 + X + 1, \\
\Phi_6 &= X^2 - X + 1
\end{aligned}
$$
의 넷이다. 앞의 셋은 [[cyclotomic-polynomial|원분다항식]]의 (5)에서, 마지막은 [[cyclotomic-polynomial-examples|원분다항식의 예]]의 (1)에서 온다. 그 곱은 X^n − 1 의 기약 분해의 (1)을 $n = 6$에 쓰면 $\prod_{d \in \operatorname{Div}(6)} \Phi_d = X^6 - 1$이다.
:::

:::exercise[X 에 X² 을 넣은 Φ₃]
[[power-minus-one-is-separable-mod-p|법 p 에서 Xⁿ − 1 은 제곱 인수가 없다]]에서 정한, $X$에 $X^m$을 대입한 다항식 $f(X^m)$을 쓴다. 자연수 $n$, $m$에 대하여 "$\Phi_n(X^m) = \Phi_{nm}$"이 늘 성립하는지 묻는다.

1. $\Phi_3(X^3) = \Phi_9$임을 보여라.
2. $\Phi_3(X^2) = \Phi_3\,\Phi_6$임을 보이고, $\Phi_3(X^2)$는 $\iota(\mathbb{Q})$ 위에서 기약이 아니므로 어떤 원분다항식과도 같지 않음을 보여라.
:::

:::solution
$\Phi_3 = 1 + X + X^2$이다([[cyclotomic-polynomial|원분다항식]]의 (5)를 $p = 3$에 쓴 것). [[power-minus-one-is-separable-mod-p|법 p 에서 Xⁿ − 1 은 제곱 인수가 없다]]의 (1)의 (i)을 $N = 2$에 쓰면
$$
\Phi_3(X^m) = 1 + X^m + X^{2m}
$$
이다.

1. $m = 3$이면 $\Phi_3(X^3) = 1 + X^3 + X^6$이다. 한편 [[divisor-pairs|약수의 쌍]]의 (1)의 (iii)에 의해 $\operatorname{Div}(9) = \{1, 3, 9\}$이므로, 원분다항식의 (4)의 (ii)와 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (6)의 (iii)에 의해 $X^9 - 1 = (X^3 - 1)\,\Phi_9$이다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (11)의 (i)을 $x = X^3$, $q = 3$에 쓰면 $X^9 - 1 = (X^3 - 1)(1 + X^3 + X^6)$이다. $X^3 - 1 \ne 0$이고 [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $\mathbb{C}[X]$는 정역이므로, [[integral-domain|정역]]의 (1)에 의해 $\Phi_9 = 1 + X^3 + X^6 = \Phi_3(X^3)$이다.

2. $m = 2$이면 $\Phi_3(X^2) = 1 + X^2 + X^4$이다. [[cyclotomic-polynomial-examples|원분다항식의 예]]의 (1)에 의해 $\Phi_6 = X^2 - X + 1$이고, 곱을 펼치면
   $$
   \begin{aligned}
   &(X^2 + X + 1)(X^2 - X + 1) \\
   &\quad = (X^2 + 1)^2 - X^2 \\
   &\quad = X^4 + X^2 + 1
   \end{aligned}
   $$
   이므로 $\Phi_3(X^2) = \Phi_3\,\Phi_6$이다.

   [[cyclotomic-polynomial-is-irreducible|원분다항식의 기약성]]의 (1)에 의해 $\Phi_3$과 $\Phi_6$은 $\iota(\mathbb{Q})[X]$의 원소이고, 둘 다 차수가 $2 \ge 1$이다. 따라서 [[irreducible-polynomial|기약 다항식]]의 (2)에 의해 $\Phi_3(X^2)$는 $\iota(\mathbb{Q})$ 위에서 기약이 아니다. 한편 원분다항식의 기약성의 (1)에 의해 모든 원분다항식 $\Phi_k$는 $\iota(\mathbb{Q})$ 위에서 기약이다. 따라서 $\Phi_3(X^2)$는 어떤 $\Phi_k$와도 같지 않고, 특히 $\Phi_3(X^2) \ne \Phi_6$이다. 곧 "$\Phi_n(X^m) = \Phi_{nm}$"은 $n = m = 3$에서는 성립하지만 $n = 3$, $m = 2$에서는 성립하지 않는다.
:::
