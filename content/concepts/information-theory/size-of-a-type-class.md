---
title: 유형류의 크기
title_en: The Size of a Type Class
aliases: [유형류의 크기 어림, 다항계수의 엔트로피 어림, size of a type class, entropy bound for multinomial coefficients]
kind: theorem
field: information-theory
msc: ["94A15", "94A17", "05A10"]
level: undergrad
summary: n-유형 t 의 유형류에 든 기호열의 개수는 t 의 엔트로피의 n 배를 지수로 올린 수를 넘지 않고, 그 수를 n + 1 의 거듭제곱(지수는 글자의 개수)으로 나눈 것보다 작지 않다. 위의 어림은 유형류의 기호열이 t 로 뽑을 때 모두 같은 확률을 갖는다는 것에서, 아래의 어림은 t 로 뽑을 때 가장 확률이 큰 유형류가 t 의 유형류라는 것에서 나온다.
requires: [set, finite-set, number-of-elements-is-unique, mathematical-induction, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, finite-product-of-reals, sum-over-a-finite-set, factorial-from-zero, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, discrete-probability-space, entropy-of-a-finite-distribution, relative-entropy, self-information-and-aep, type-of-a-string, number-of-types]
proof: full
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "2절 (2.3) (p.17), 3절 (3.9) (p.32), (3.12) (p.33), 5절 Theorem 5.1 의 증명의 (5.18), (5.19) (p.44), (5.24), (5.26), (5.29)–(5.34) (p.45), Exercise 5.7 (p.46)"
    checked: original
    note: "(1)은 (3.9), (2)는 (5.29), (3)은 (5.26)이다. 증명의 길도 출처와 같다. 위의 어림은 (5.19), 아래의 어림은 (5.31)이다. (5.34)는 두 확률의 비를 적고 m!/n! ≥ n^{m−n} 을 쓰는데, 이 부등식의 증명과 마무리는 Exercise 5.7 로 남긴다. 비를 쓰면 p(a) = 0 이고 q(a) > 0 인 글자에서 분모가 0 이 되므로, 이 항목은 나누지 않는 꼴 m!·k^k ≥ k!·k^m 으로 고쳐 증명한다. 출처의 (3.12)는 유형의 열이 p 로 갈 때 유형류의 크기의 로그를 N 으로 나눈 것이 S(p)로 간다는 극한이고(2절의 (2.3)도 같은 극한이다), 이 항목의 (4)는 자연수 n 하나에서의 어림이다."
  - ref: infotheo-rocq-formalization
    loc: "information_theory/types.v:433 (tuple_dist_type_entropy), 478 (card_typed_tuples), 509 (card_typed_tuples_alt)"
    checked: original
    note: "출처의 433행이 (1), 478행이 (3)의 위의 어림이다. 509행은 같은 어림을 유형류가 전형 집합의 부분집합이라는 것으로 다시 증명한 것이다. 로그와 지수의 밑은 2 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$-유형, $\operatorname{PM}_n(A)$, 유형류 $\operatorname{Tc}_n(t)$, 확률 $P_t^n$은 [[type-of-a-string|기호열의 유형과 유형류]]의 것이다. 엔트로피 $\operatorname{H}(t)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고 $t^n$은 [[self-information-and-aep|정보량의 평균과 점근 등분배]]의 것이며, $\ln$과 $\exp$는 [[natural-logarithm|자연로그]]와 [[exponential-function|지수함수]]이다. $A$는 공집합이 아닌 유한집합이고 $n$은 자연수이며 $t$는 $n$-유형이다.

1. (유형류 안의 확률) 모든 $x \in \operatorname{Tc}_n(t)$에서 $t^n(x) = \exp(-n\operatorname{H}(t))$이다. 따라서
   $$
   \begin{aligned}
   &P_t^n(\operatorname{Tc}_n(t)) \\
   &= |\operatorname{Tc}_n(t)| \exp(-n\operatorname{H}(t))
   \end{aligned}
   $$
   이다.
2. (가장 확률이 큰 유형류) 모든 $n$-유형 $s$에서
   $$
   P_t^n(\operatorname{Tc}_n(s)) \le P_t^n(\operatorname{Tc}_n(t))
   $$
   이다.
3. (크기의 어림)
   $$
   \begin{aligned}
   \frac{\exp(n\operatorname{H}(t))}{(n + 1)^{|A|}} &\le |\operatorname{Tc}_n(t)| \\
   &\le \exp(n\operatorname{H}(t))
   \end{aligned}
   $$
   이다.
4. (로그의 꼴)
   $$
   \begin{aligned}
   0 &\le \operatorname{H}(t) - \frac{1}{n}\ln |\operatorname{Tc}_n(t)| \\
   &\le \frac{|A| \ln(n + 1)}{n}
   \end{aligned}
   $$
   이다.
:::

:::english
$n$-types, $\operatorname{PM}_n(A)$, type classes $\operatorname{Tc}_n(t)$ and the probability $P_t^n$ are as in the entry on types and type classes. The entropy $\operatorname{H}(t)$ and the function $t^n$ are as in their entries, and $\ln$ and $\exp$ are the natural logarithm and the exponential function. $A$ is a nonempty finite set, $n$ is a natural number, and $t$ is an $n$-type.

1. (Probability inside a type class) For all $x \in \operatorname{Tc}_n(t)$ we have $t^n(x) = \exp(-n\operatorname{H}(t))$. Hence
   $$
   \begin{aligned}
   &P_t^n(\operatorname{Tc}_n(t)) \\
   &= |\operatorname{Tc}_n(t)| \exp(-n\operatorname{H}(t)).
   \end{aligned}
   $$
2. (The type class of largest probability) For all $n$-types $s$,
   $$
   P_t^n(\operatorname{Tc}_n(s)) \le P_t^n(\operatorname{Tc}_n(t)).
   $$
3. (Estimate of the size)
   $$
   \begin{aligned}
   \frac{\exp(n\operatorname{H}(t))}{(n + 1)^{|A|}} &\le |\operatorname{Tc}_n(t)| \\
   &\le \exp(n\operatorname{H}(t)).
   \end{aligned}
   $$
4. (Logarithmic form)
   $$
   \begin{aligned}
   0 &\le \operatorname{H}(t) - \frac{1}{n}\ln |\operatorname{Tc}_n(t)| \\
   &\le \frac{|A| \ln(n + 1)}{n}.
   \end{aligned}
   $$
:::

## 직관

글자의 비율이 $t$로 정해진 길이 $n$인 글은 몇 개나 될까요? 계승으로 적은 정확한 답이 있지만, 크기를 가늠하기는 어렵습니다. (3)은 그 답이 대략 $\exp(n\operatorname{H}(t))$라고 말합니다. 엔트로피가 "그런 글이 몇 개인가"를 재는 수가 되는 것입니다.

위의 어림은 확률을 세는 데 쓰는 요령입니다. 글자를 $t$로 독립으로 뽑으면 비율이 꼭 $t$인 열은 모두 확률이 $\exp(-n\operatorname{H}(t))$입니다. 확률의 합은 $1$을 넘지 못하므로 그런 열은 $\exp(n\operatorname{H}(t))$개를 넘을 수 없습니다.

아래의 어림은 그 확률의 합이 너무 작지 않다는 말입니다. $t$로 뽑았으니 비율이 $t$인 유형류가 다른 유형류보다 덜 나올 까닭이 없고, 이것이 (2)입니다. 유형류는 $(n + 1)^{|A|}$개 이하이므로, 그 가운데 확률이 가장 큰 것은 적어도 $1/(n + 1)^{|A|}$의 확률을 갖습니다.

$t$로 뽑아도 비율이 정확히 $t$가 될 확률은 작을 수 있습니다. (3)은 그 확률이 $n$의 거듭제곱보다 빠르게 작아지지는 않는다고만 말합니다.

## 증명

:::idea
$t$로 뽑은 확률 $P_t^n$ 아래에서 유형류들을 견준다. (2)는 계승의 부등식 $m!\,k^k \ge k!\,k^m$을 글자마다 써서 곱한 것이다. (3)은 (1), (2)와 유형의 개수의 어림에서 나온다.
:::

:::hint
$m \ge k$이면 $m!/k!$은 $k$보다 큰 수 $m - k$개의 곱이다. $m < k$이면 어떤가?
:::

:::hint
$k_i = n\,t(a_i)$로 두고 $t(a_i)$ 대신 정수 $k_i$를 밑으로 써 보자.
:::

:::proof
[[type-of-a-string|기호열의 유형과 유형류]]의 번호를 "유형의 (3)"처럼 쓴다.

**(1)의 증명.** $x \in \operatorname{Tc}_n(t)$이면 $t_x = t$는 $t$로 지배되므로 유형의 (6)의 (ii)에 의해
$$
\begin{aligned}
t^n(x) &= \exp\Bigl(n \sum_{a \in \operatorname{supp} t} t(a) \ln t(a)\Bigr) \\
&= \exp(-n\operatorname{H}(t))
\end{aligned}
$$
이다. 뒤의 등식은 엔트로피의 (1)의 (iii)이다. 유형류는 유한집합이므로 [[discrete-probability-space|이산 확률공간]]의 (3)과 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iv)에 의해 둘째 식이 나온다.

**계승의 부등식.** $m$, $k$가 $0$ 이상인 정수이면
$$
m!\,k^k \ge k!\,k^m
$$
이다. $k = 0$이면 왼쪽은 $m! \ge 1$이고 오른쪽은 $0^m \le 1$이다. $k \ge 1$이라 하자. $m = k$이면 등식이다. $m \ge k$에서 성립하면 $m + 1 \ge k$이므로
$$
\begin{aligned}
(m + 1)!\,k^k &= (m + 1)\,m!\,k^k \\
&\ge k \cdot k!\,k^m = k!\,k^{m+1}
\end{aligned}
$$
이다. 따라서 [[mathematical-induction|귀납법]]에 의해 모든 $m \ge k$에서 성립한다. 또 $0 \le m < k$이고 $m + 1$에서 성립하면
$$
\begin{aligned}
(m + 1)\,m!\,k^k &\ge k \cdot k!\,k^m \\
&\ge (m + 1)\,k!\,k^m
\end{aligned}
$$
이므로 $m + 1 > 0$으로 나누어 $m$에서 성립한다. $k - m$에 대한 귀납법에 의해 $0 \le m \le k$인 모든 $m$에서도 성립한다.

**(2)의 증명.** $r = |A|$라 하고 $A$의 원소를 $a_1, \dots, a_r$로 늘어놓자. $k_i = n\,t(a_i)$, $m_i = n\,s(a_i)$는 $0$ 이상인 정수이고 그 합은 모두 $n$이다. $1 \le i \le r$에서 $m_i!\,k_i^{k_i} \ge k_i!\,k_i^{m_i} \ge 0$이므로, [[order-properties-of-reals|실수의 순서의 성질]]의 (11)의 (i)을 되풀이해 곱하면 [[finite-product-of-reals|실수의 유한 곱]]의 (3)에 의해
$$
\begin{aligned}
&(m_1! \cdots m_r!)\,(k_1^{k_1} \cdots k_r^{k_r}) \\
&\ge (k_1! \cdots k_r!)\,(k_1^{m_1} \cdots k_r^{m_r})
\end{aligned}
$$
이다. $k_i = n\,t(a_i)$이므로 [[power-of-a-real-number|실수의 거듭제곱]]의 (2)에 의해 $k_i^{k_i} = n^{k_i}\,t(a_i)^{k_i}$, $k_i^{m_i} = n^{m_i}\,t(a_i)^{m_i}$이다. $n^{k_1} \cdots n^{k_r} = n^n = n^{m_1} \cdots n^{m_r}$이므로 양변을 양수 $n^n$으로 나누고, 이어서 계승들로 나눈 뒤 $n!$을 곱하면
$$
\begin{aligned}
&\frac{n!}{k_1! \cdots k_r!}\,t(a_1)^{k_1} \cdots t(a_r)^{k_r} \\
&\ge \frac{n!}{m_1! \cdots m_r!}\,t(a_1)^{m_1} \cdots t(a_r)^{m_r}
\end{aligned}
$$
이다. 유형의 (3)의 (ii)와 (6)의 (iii)에 의해 왼쪽은 $P_t^n(\operatorname{Tc}_n(t))$이고 오른쪽은 $P_t^n(\operatorname{Tc}_n(s))$이다. $t(a_i) = 0$이고 $m_i > 0$인 $i$가 있으면 오른쪽은 $0$이고, 이 경우도 위의 계산에 들어 있다.

**(3)의 증명.** 확률은 $1$ 이하이므로 (1)에 의해 $|\operatorname{Tc}_n(t)| \exp(-n\operatorname{H}(t)) \le 1$이고, 위의 어림이 나온다. 유형의 (4)의 (ii)에서 $E = \operatorname{PM}(A)$로 두고 (2)와 [[number-of-types|유형의 개수]]의 (2)를 쓰면
$$
\begin{aligned}
1 &= \sum_{s \in \operatorname{PM}_n(A)} P_t^n(\operatorname{Tc}_n(s)) \\
&\le |\operatorname{PM}_n(A)|\,P_t^n(\operatorname{Tc}_n(t)) \\
&\le (n + 1)^{|A|}\,P_t^n(\operatorname{Tc}_n(t))
\end{aligned}
$$
이다. (1)을 넣고 양변에 $\exp(n\operatorname{H}(t))/(n + 1)^{|A|}$을 곱하면 아래의 어림이다.

**(4)의 증명.** (3)의 수는 모두 양수이고 $\ln$은 순증가이므로, [[laws-of-logarithm|로그의 성질]]의 (2), (3)과 [[exponential-function|지수함수]]의 (1)에 의해
$$
\begin{aligned}
&n\operatorname{H}(t) - |A| \ln(n + 1) \\
&\le \ln |\operatorname{Tc}_n(t)| \le n\operatorname{H}(t)
\end{aligned}
$$
이다. $n$으로 나누고 옮기면 된다.
:::

## 예시와 반례

:::example[글자가 셋이고 길이가 4인 경우]
$t = (1/2, 1/4, 1/4)$, $n = 4$이면 유형류의 원소는 $\frac{4!}{2!\,1!\,1!} = 12$개입니다. $\operatorname{H}(t) = \frac{3}{2}\ln 2$이므로 위의 어림은 $\exp(6\ln 2) = 64$이고 아래의 어림은 $64/125 = 0.512$입니다. 길이가 짧으면 두 어림이 많이 벌어져 있습니다.
:::

:::example[가운데 이항계수]
$A = \{0, 1\}$, $n = 2j$이고 $t = (1/2, 1/2)$이면 유형류의 원소는 $C(2j, j)$개이고 $\operatorname{H}(t) = \ln 2$입니다. (3)은
$$
\frac{4^j}{(2j + 1)^2} \le C(2j, j) \le 4^j
$$
입니다. $j = 5$이면 $1024/121 \approx 8.46$, $252$, $1024$입니다.
:::

:::counterexample[다른 분포로 뽑은 경우]
(2)는 $t$ 자신으로 뽑을 때의 말입니다. $A = \{0, 1\}$, $n = 2$이고 $1$이 나올 확률이 $9/10$인 분포로 뽑으면, $t = (1/2, 1/2)$의 유형류 $\{(0, 1), (1, 0)\}$의 확률은 $0.18$이고 $(1, 1)$만 있는 유형류의 확률은 $0.81$입니다.
:::

:::counterexample[계승의 부등식에서 k 를 m 으로 바꾼 꼴]
$m!\,k^k \ge k!\,k^m$의 오른쪽에서 밑을 $m$으로 바꾼 $m!\,m^k \ge k!\,m^m$은 거짓일 수 있습니다. $m = 2$, $k = 1$이면 왼쪽은 $4$이고 오른쪽도 $4$이지만, $m = 3$, $k = 1$이면 왼쪽은 $18$, 오른쪽은 $27$입니다.
:::

## 확인 질문

:::check[(3)의 위의 어림에서 등호가 성립하는 것은 언제인가?]
(1)에 의해 $P_t^n(\operatorname{Tc}_n(t)) = 1$일 때입니다. $\operatorname{supp} t$에 글자가 둘 이상 있으면 그 가운데 한 글자만 되풀이한 열은 $t^n$의 값이 양수이고 유형이 $t$가 아니므로 이 확률은 $1$보다 작습니다. 따라서 한 글자 $a$에서 $t(a) = 1$일 때만 등호가 성립합니다. 이때 유형류는 원소가 하나이고 $\operatorname{H}(t) = 0$입니다.
:::

:::check[$A = \{a, b\}$이고 $t(a) = 1$, $s(b) = 1/n$이면 (2)의 왼쪽은 얼마인가?]
$s$의 유형류에 든 열에는 $t$의 값이 $0$인 글자 $b$가 나오므로 $0$입니다. 오른쪽은 $1$입니다.
:::

:::check[(3)의 아래의 어림에서 지수를 $|A|$ 대신 $|A| - 1$로 바꾸어도 되는가?]
됩니다. 증명에서 쓴 것은 $|\operatorname{PM}_n(A)|$의 어림뿐이고, [[number-of-types|유형의 개수]]의 (2)는 $(n + 1)^{|A| - 1}$ 이하라는 것도 말합니다.
:::
