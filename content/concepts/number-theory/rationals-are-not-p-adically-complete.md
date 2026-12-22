---
title: 유리수체는 p진 거리로 완비가 아니다
title_en: The Rationals Are Not p-adically Complete
aliases: [유리수의 p진 불완비성, incompleteness of the rationals for the p-adic metric]
kind: theorem
field: number-theory
msc: ["11S99", "54E50"]
level: undergrad
summary: 소수 p 마다, p 의 지수가 제곱수인 거듭제곱 p, p⁴, p⁹, … 을 차례로 더한 정수의 수열은 p진 코시 수열이지만 어떤 유리수로도 p진 수렴하지 않는다. 따라서 유리수체는 어느 소수 p 에 대해서도 p진 거리로 완비가 아니고, 그 완비화에는 유리수가 아닌 원소가 있다. 보통 절댓값으로도 완비가 아니다.
requires: [divisibility, prime-number, mathematical-induction, congruence-modulo-n, power-of-a-real-number, real-power, absolute-value, square-root-exists, finite-sums-in-a-ring, rational-numbers-field, absolute-value-on-a-field, non-archimedean-absolute-value, p-adic-absolute-value, p-adic-limits-in-the-rationals, archimedean-property, convergence-in-metric-spaces, cauchy-sequence-in-metric-space, complete-metric-space, metric-completion, completion-of-a-field-with-absolute-value]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "14.2절 Completeness, Definition 14.2.1 뒤의 두 문단과 Definition 14.2.2 (p.147)"
    checked: original
    note: "출처는 완비의 정의와, 보통 절댓값으로 ℚ 를 완비화하면 ℝ 이라는 것을 적는다. (3)의 보통 절댓값의 경우는 이것과 √2 가 무리수라는 것에서 나온다."
  - ref: semmes-p-adic-numbers
    loc: "p.4, 식 (24)와 그 뒤의 두 문단"
    checked: original
    note: "출처는 유리수의 p진 코시 수열을 정의하고, 이웃한 항의 차가 0 으로 수렴하면 p진 코시 수열이라는 것을 강한 삼각부등식에서 얻는다. ℚ 를 p진 거리로 완비화하여 ℚ_p 를 얻는다고 적고, ℚ 자신이 p진 거리로 완비인지는 이 대목에서 말하지 않는다."
  - ref: chen-napkin
    loc: "Bonus: A hint of p-adic numbers 장, Algebraic perspective 절, Constructing ℚ_p 소절의 연습 [Unimportant but tricky], tex/calculus/p-adic.tex:244–248; Analytic perspective 절, Philosophical notes 소절의 문장, 496–498, 511–515; More fun with geometric series 소절의 Proposition, 430–440"
    checked: original
    note: "출처는 511–512행에서 ℚ 가 p진 절댓값으로도 완비가 아니라고 증명 없이 적는다. (2)의 첫 문장이 이것이다. 244–248행의 연습은 유리수가 언젠가부터 주기적인 p진 전개와 꼭 대응한다는 것이다. (1)의 수열의 극한은 자릿수 1 이 제곱수 번째 자리에만 있는 전개에 해당하므로 그 연습에서도 유리수가 아님을 알 수 있다. 이 항목은 전개를 쓰지 않고 정수의 크기를 견주어 증명한다. 496–498행은 1, 1.4, 1.41, 1.414, … 를 들어 보통 절댓값의 ℚ 에서 수렴하지 않는 수열을 말하고, (3)과 같은 사실이다. 반례 '1을 고르게 놓은 수열'의 극한은 430–440행의 등비급수의 합이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이고, $|\cdot|_p$는 [[p-adic-absolute-value|p진 절댓값]], $|\cdot|_{\infty}$는 [[rational-numbers-field|유리수체]] $\mathbb{Q}$의 보통 절댓값([[absolute-value-on-a-field|체 위의 절댓값]]의 (4))이다. 완비는 [[complete-metric-space|완비 거리공간]]의 것이고, 체의 완비화는 [[completion-of-a-field-with-absolute-value|절댓값을 갖는 체의 완비화]]의 것이다. 합의 기호 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다. 자연수 $n$에 대하여
$$
x_n = \sum_{k=1}^{n} p^{k^2} = p + p^4 + \cdots + p^{n^2}
$$
으로 둔다. $(x_n)$은 자연수의 수열이다.

1. (유리수의 $p$진 극한이 없는 코시 수열)
   - (i) $n < m$인 모든 자연수 $n$, $m$에서 $|x_m - x_n|_p = p^{-(n+1)^2}$이다. 따라서 $(x_n)$은 $p$진 거리의 코시 수열이다.
   - (ii) $(x_n)$은 어떤 유리수로도 $p$진 거리로 수렴하지 않는다.
2. (완비가 아니다) $\mathbb{Q}$는 $|\cdot|_p$로 완비가 아니다. $(L, j)$가 $(\mathbb{Q}, |\cdot|_p)$의 완비화이면 $n$번째 항이 $j(x_n)$인 수열은 $L$에서 수렴하고, 그 극한은 $j(\mathbb{Q})$의 원소가 아니다. 특히 $j : \mathbb{Q} \to L$은 전사가 아니다.
3. (보통 절댓값) $\mathbb{Q}$는 $|\cdot|_{\infty}$로도 완비가 아니다.
:::

:::english
Let $p$ be a prime, $|\cdot|_p$ the $p$-adic absolute value, and $|\cdot|_{\infty}$ the usual absolute value on the field $\mathbb{Q}$ of rational numbers. Completeness is as in the entry on complete metric spaces, and completions of fields are as in the entry on completions of fields with an absolute value. The symbol $\sum$ is that of finite sums in a ring. For a natural number $n$ put
$$
x_n = \sum_{k=1}^{n} p^{k^2} = p + p^4 + \cdots + p^{n^2}.
$$
Then $(x_n)$ is a sequence of natural numbers.

1. (A Cauchy sequence without a rational $p$-adic limit)
   - (i) For all natural numbers $n < m$ we have $|x_m - x_n|_p = p^{-(n+1)^2}$. Hence $(x_n)$ is a Cauchy sequence for the $p$-adic metric.
   - (ii) $(x_n)$ does not converge to any rational number in the $p$-adic metric.
2. (Not complete) $\mathbb{Q}$ is not complete with respect to $|\cdot|_p$. If $(L, j)$ is a completion of $(\mathbb{Q}, |\cdot|_p)$, then the sequence with $n$th term $j(x_n)$ converges in $L$, and its limit is not an element of $j(\mathbb{Q})$. In particular $j : \mathbb{Q} \to L$ is not surjective.
3. (The usual absolute value) $\mathbb{Q}$ is not complete with respect to $|\cdot|_{\infty}$ either.
:::

## 직관

정수를 $p$진법으로 적는다고 해 봅시다. $x_n$은 $1$이 $p$의 자리, $p^4$의 자리, $p^9$의 자리, …에 하나씩 있고 나머지 자리는 $0$인 수입니다. $n$을 늘리면 훨씬 높은 자리에 $1$이 하나 더 생깁니다. $p$진 거리에서는 높은 자리일수록 작은 변화이므로 이 수열은 아주 빠르게 안정됩니다.

이 수열이 분모가 $b$인 유리수 $a/b$로 다가간다면 정수 $bx_n - a$는 $p$의 매우 큰 거듭제곱 $p^{(n+1)^2}$으로 나누어떨어져야 합니다. 그런데 $bx_n - a$는 보통의 크기로 $p^{n^2}$의 상수배쯤밖에 되지 않습니다. 큰 수로 나누어떨어지는 작은 정수는 $0$뿐입니다. 그래서 $n$이 크면 $bx_n = a$여야 하고, 수열이 어느 번호부터 변하지 않아야 합니다. 이것은 $1$이 계속 더해진다는 것과 어긋납니다.

지수로 제곱수를 쓴 까닭이 여기에 있습니다. 다음에 더할 $p^{(n+1)^2}$이 지금까지의 합보다 월등히 커서, 분모 $b$를 곱한 것으로는 그 차이를 메우지 못합니다. $1$이 고르게 놓인 $1 + p + p^2 + \cdots$에서는 이런 일이 일어나지 않습니다.

## 증명

:::idea
한 정수 $bx_n - a$의 크기를 두 절댓값으로 잰다. $p$진으로 작다는 것은 큰 거듭제곱으로 나누어떨어진다는 뜻이고, 보통 절댓값은 그 거듭제곱보다 작다. 두 가지를 함께 만족하는 정수는 $0$뿐이다.
:::

:::hint
$x_n \le 2p^{n^2}$임을 귀납법으로 보이자.
:::

:::hint
$(x_n)$이 $r$로 수렴한다면 $|x_n - r|_p \le p^{-(n+1)^2}$이다. $m$이 큰 $x_m$을 사이에 넣어 강한 삼각부등식을 써 보자.
:::

:::hint
$r = a/b$로 쓰고 정수 $c_n = bx_n - a$를 보자. $n$이 충분히 크면 $c_n = 0$이고 $c_{n+1} = 0$이다.
:::

:::proof
**(1)의 (i)의 증명.** $x_m - x_n = \sum_{k=n+1}^{m} p^{k^2}$이다([[finite-sums-in-a-ring|환의 유한 합]]의 (4)). [[p-adic-absolute-value|p진 절댓값]]의 (2)의 (i)에 의해 $|p^{k^2}|_p = p^{-k^2}$이고, $k > n + 1$이면 $k^2 > (n+1)^2$이므로 이 값은 $p^{-(n+1)^2}$보다 작다. $|\cdot|_p$는 비아르키메데스 절댓값이므로 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (3)의 (ii)를 $l = n + 1$로 쓰면 $|x_m - x_n|_p = p^{-(n+1)^2}$이다.

모든 자연수 $n$에서 $p^n \ge 2^n > n$이므로 $p^{-(n+1)^2} \le p^{-n} < 1/n$이다. 양수 $\varepsilon$에 대하여 [[archimedean-property]]의 (3)에 의해 $1/M < \varepsilon$인 자연수 $M$이 있다. $M \le n < m$이면 $|x_m - x_n|_p < 1/n \le 1/M < \varepsilon$이고, $n = m$이면 거리는 $0$이다. 따라서 $(x_n)$은 $p$진 거리의 코시 수열이다.

**(1)의 (ii)의 증명.** $(x_n)$이 $p$진 거리로 유리수 $r$에 수렴한다고 하자. $r = a/b$인 정수 $a$와 자연수 $b$가 있다. $c_n = bx_n - a$로 두면 $c_n$은 정수이다.

*$p$진 크기.* 자연수 $n$에 대하여 $|x_m - r|_p < p^{-(n+1)^2}$이고 $m > n$인 자연수 $m$이 있다. (i)과 강한 삼각부등식에 의해
$$
\begin{aligned}
&|x_n - r|_p \\
&\ \le \max\{|x_n - x_m|_p,\ |x_m - r|_p\} \\
&\ = p^{-(n+1)^2}
\end{aligned}
$$
이다. [[p-adic-absolute-value|p진 절댓값]]의 (3)의 (i)에 의해 $|b|_p \le 1$이므로 $|c_n|_p = |b|_p\,|x_n - r|_p \le p^{-(n+1)^2}$이고, 같은 항목의 (3)의 (ii)에 의해 $p^{(n+1)^2} \mid c_n$이다.

*보통 크기.* 모든 자연수 $n$에서 $0 < x_n \le 2p^{n^2}$이다. $n = 1$이면 $x_1 = p \le 2p$이다. $n$에서 성립하면 $2 \le p \le p^{2n+1}$이므로
$$
\begin{aligned}
x_{n+1} &\le 2p^{n^2} + p^{(n+1)^2} \\
&\le p^{2n+1}p^{n^2} + p^{(n+1)^2} \\
&= 2p^{(n+1)^2}
\end{aligned}
$$
이다. 따라서 $|c_n|_{\infty} \le 2b\,p^{n^2} + |a|_{\infty} \le (2b + |a|_{\infty})\,p^{n^2}$이다.

*모순.* $N = 2b + |a|_{\infty}$라 하자. $N$은 자연수이다. $n \ge N$이면 $p^{2n+1} > 2n + 1 > N$이므로
$$
|c_n|_{\infty} \le N p^{n^2} < p^{2n+1}p^{n^2} = p^{(n+1)^2}
$$
이다. $c_n$은 $p^{(n+1)^2}$의 배수이고 보통 절댓값이 $p^{(n+1)^2}$보다 작으므로 $c_n = 0$이다. $n = N$과 $n = N + 1$에 이것을 쓰면
$$
0 = c_{N+1} - c_N = b\,p^{(N+1)^2}
$$
인데 $b \ge 1$이므로 모순이다. 따라서 $(x_n)$은 어떤 유리수로도 $p$진 거리로 수렴하지 않는다.

**(2)의 증명.** 첫 문장은 (1)과 완비의 정의에서 나온다. $(L, j)$가 $(\mathbb{Q}, |\cdot|_p)$의 완비화라 하자. [[completion-of-a-field-with-absolute-value|절댓값을 갖는 체의 완비화]]의 (1)에 의해 $(L, j)$는 거리공간 $\mathbb{Q}$의 완비화이므로, [[metric-completion]]의 (1)의 (iii)에 의해 $n$번째 항이 $j(x_n)$인 수열은 $L$의 코시 수열이고, $L$이 완비이므로 어떤 $y \in L$로 수렴한다. $y = j(r)$인 유리수 $r$가 있다면 같은 (iii)에 의해 $(x_n)$이 $r$로 수렴하므로 (1)의 (ii)와 어긋난다. 따라서 $y \notin j(\mathbb{Q})$이다.

**(3)의 증명.** $\mathbb{Q}$가 $|\cdot|_{\infty}$로 완비라 하자. [[completion-of-a-field-with-absolute-value|절댓값을 갖는 체의 완비화]]의 (5)의 (ii)에 의해 $(\mathbb{R}, \iota)$는 $(\mathbb{Q}, |\cdot|_{\infty})$의 완비화이고, 같은 항목의 (3)의 (iii)에 의해 $\mathbb{N}$에서 $\mathbb{Q}$로의 전사가 있으므로 (5)의 (i)에 의해 $\iota : \mathbb{Q} \to \mathbb{R}$는 전사이다. 그러면 $\sqrt{2}$가 유리수가 되어 [[square-root-exists]]의 (3)과 어긋난다. $\blacksquare$
:::

## 예시와 반례

:::example[p = 2 일 때의 처음 네 항]
$p = 2$이면 $x_1 = 2$, $x_2 = 18$, $x_3 = 530$, $x_4 = 66066$입니다. 이웃한 항의 차는 $2^4$, $2^9$, $2^{16}$이므로 $2$진 거리는 $1/16$, $1/512$, $1/65536$으로 빠르게 줄어듭니다. 보통 거리로는 항들이 점점 빠르게 멀어집니다.

$x_4 = 66066$을 법 $2^4$, $2^9$, $2^{16}$으로 줄이면 $2$, $18$, $530$입니다. 뒤의 항이 앞의 항에서 정해진 낮은 자리를 바꾸지 않는 것을 볼 수 있습니다.
:::

:::counterexample[1을 고르게 놓은 수열]
지수를 $k^2$ 대신 $k$로 하면 결론이 달라집니다. $y_n = \sum_{k=0}^{n} p^k$은 $p$진 거리로 유리수 $1/(1 - p)$에 수렴합니다([[p-adic-limits-in-the-rationals|유리수체 안의 p진 극한의 예]]의 (2)). $a = -1$, $b = p - 1$로 두면 정수 $by_n - a = (p - 1)y_n + 1$은 $p^{n+1}$입니다. $p^{n+1}$로 나누어떨어지지만 보통 크기도 꼭 $p^{n+1}$이어서, 증명의 마지막 단계에서 필요한 "더 작다"가 성립하지 않습니다.
:::

## 확인 질문

:::check[지수 k² 대신 2k 를 쓴 수열은 유리수로 수렴하는가?]
수렴합니다. $\sum_{k=0}^{n} p^{2k}$은 (공비가 $p^2$인 등비급수의 부분합이므로) $p$진 거리로 $1/(1 - p^2)$에 수렴하고, $\sum_{k=1}^{n} p^{2k}$은 여기서 $1$을 뺀 $p^2/(1 - p^2)$으로 수렴합니다. $1$이 드문드문 놓이더라도 간격이 일정하면 유리수가 될 수 있습니다.
:::

:::check[p = 3 으로 만든 수열은 5진 거리로도 코시 수열인가?]
아닙니다. $x_{n+1} - x_n = 3^{(n+1)^2}$이고 $5 \nmid 3$이므로 이웃한 두 항의 $5$진 거리는 늘 $1$입니다. $(x_n)$은 $3$에 맞추어 만든 수열입니다.
:::
