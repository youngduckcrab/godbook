---
title: q-이항계수의 계수별 극한
title_en: Coefficientwise Limits of q-Binomial Coefficients
aliases: ["q-이항계수의 극한", "가우스 이항계수의 극한", "limit of Gaussian binomial coefficients", "coefficientwise limit of q-binomial coefficients"]
kind: proposition
field: combinatorics
msc: ["05A30", "05A17", "13F25"]
level: undergrad
summary: "아래 번호 k 를 고정하고 n 을 키우면 q-이항계수가 (q; q)ₖ 의 역원으로, k 와 n − k 가 함께 커지면 분할의 생성함수로 계수별로 수렴한다는 것을 증명한다. 몇 차까지 계수가 같은지도 밝힌다."
requires: [ring, formal-power-series, coefficientwise-limit, q-binomial-coefficient, q-shifted-factorial, q-binomial-product-formula, partition-generating-function, rescaling-substitution-of-power-series]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.4. q-binomial coefficients, 4.4.6. Limits of q-binomial coefficients, Proposition 4.4.28 과 두 증명, pp. 269–273; A.3.4. q-binomial coefficients, Exercise A.3.4.9, p. 555"
    checked: original
    note: "(2)의 (i)이 Proposition 4.4.28 이다. 출처는 극한을 n 의 분할 가운데 길이가 k 이하인 것의 개수를 계수로 갖는 멱급수로도 적는다. 첫째 증명은 곱 꼴의 분자가 1 로 가는 것을 쓰고, 둘째 증명은 상자에 드는 분할의 합이 길이가 k 이하인 분할의 합의 부분합이라는 것을 쓴다. 이 항목의 (1)의 (i)의 증명은 첫째 증명의 길을 유한한 차수의 비교로 적은 것이다. Exercise A.3.4.9 는 r > s > 0 인 정수에 대하여 위 번호가 rn + u, 아래 번호가 sn + v 인 q-이항계수의 극한을 묻는 문제로, (2)의 (ii)의 한 경우이다. 예시 '$k = 2$인 경우'의 다항식들은 270 쪽에 n = 6 까지 적혀 있다. 269–270쪽은 보통의 이항계수에서는 n 을 키운 극한이 없다고 견주는데, 직관의 마지막 문단과 같은 말이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$은 단위원을 갖는 가환환([[ring|환]]의 뜻)이고 $R[[{q}]]$는 부정원을 $q$로 쓴 [[formal-power-series|형식적 멱급수환]]이다. 계수별 극한과 "계수가 $N$차까지 같다"는 [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 것이다. $R[[{q}]]$의 원소 $\genfrac{[}{]}{0pt}{}{n}{k}_{q}$와, $d \ge 1$인 정수에 대한 $\genfrac{[}{]}{0pt}{}{n}{k}_{q^d}$는 [[q-binomial-coefficient|q-이항계수]]의 값이고, $(q; q)_k$, $(q; q)_{\infty}$, $(q^d; q^d)_k$, $(q^d; q^d)_{\infty}$는 [[q-shifted-factorial|q-포흐하머 기호]]의 것이다. $\frac{1}{f}$는 가역인 $f$의 역원 $f^{-1}$이다.

1. (같은 차수의 범위) $n$, $k$, $N$이 정수이고 $0 \le k \le n$이라 하자.
   - (i) $N \le n - k$이면 $\genfrac{[}{]}{0pt}{}{n}{k}_{q}$와 $\frac{1}{(q; q)_k}$의 계수가 $N$차까지 같다.
   - (ii) $N \le k$이고 $N \le n - k$이면 $\genfrac{[}{]}{0pt}{}{n}{k}_{q}$와 $\frac{1}{(q; q)_{\infty}}$의 계수가 $N$차까지 같다.
2. (극한)
   - (i) $k \ge 0$인 정수를 고정하면
     $$
     \lim_{n \to \infty} \genfrac{[}{]}{0pt}{}{n}{k}_{q} = \frac{1}{(q; q)_k}
     $$
     이다.
   - (ii) $m$이 정수이고, $m$ 이상인 정수 $i$마다 정수 $n_i \ge 0$과 정수 $k_i$가 정해져 있다고 하자. $0$ 이상인 모든 정수 $N$에 대하여 정수 $K \ge m$이 있어 $i \ge K$이면 $k_i \ge N$이고 $n_i - k_i \ge N$이라 하자. 그러면
     $$
     \lim_{i \to \infty} \genfrac{[}{]}{0pt}{}{n_i}{k_i}_{q} = \frac{1}{(q; q)_{\infty}}
     $$
     이다.
3. (가운데에서 일정한 거리) $j$가 정수이고 $r \ge 0$이 정수이면
   $$
   \lim_{m \to \infty} \genfrac{[}{]}{0pt}{}{2m+r}{m+j}_{q} = \frac{1}{(q; q)_{\infty}}
   $$
   이다. 특히 $\genfrac{[}{]}{0pt}{}{2m}{m+j}_{q}$와 $\genfrac{[}{]}{0pt}{}{2m+1}{m+j}_{q}$의 극한이 모두 $\frac{1}{(q; q)_{\infty}}$이다.
4. (밑이 $q^d$인 꼴) $d \ge 1$인 정수라 하자. (2)와 (3)의 등식은 q-이항계수의 $q$에서의 값을 $q^d$에서의 값으로, $(q; q)_k$와 $(q; q)_{\infty}$를 $(q^d; q^d)_k$와 $(q^d; q^d)_{\infty}$로 바꾸어도 성립한다. 예를 들어
   $$
   \lim_{m \to \infty} \genfrac{[}{]}{0pt}{}{2m}{m+j}_{q^d} = \frac{1}{(q^d; q^d)_{\infty}}
   $$
   이다.
:::

:::english
$R$ is a commutative ring with unity (in the sense of the entry on rings) and $R[[{q}]]$ is the ring of formal power series with the indeterminate written $q$. Coefficientwise limits and "the coefficients agree up to degree $N$" are as in the entry on coefficientwise limits. The elements $\genfrac{[}{]}{0pt}{}{n}{k}_{q}$ and, for an integer $d \ge 1$, $\genfrac{[}{]}{0pt}{}{n}{k}_{q^d}$ of $R[[{q}]]$ are values of $q$-binomial coefficients, and $(q; q)_k$, $(q; q)_{\infty}$, $(q^d; q^d)_k$, $(q^d; q^d)_{\infty}$ are as in the entry on the $q$-Pochhammer symbol. $\frac{1}{f}$ is the inverse $f^{-1}$ of a unit $f$.

1. (Range of equal coefficients) Let $n$, $k$, $N$ be integers with $0 \le k \le n$.
   - (i) If $N \le n - k$, then the coefficients of $\genfrac{[}{]}{0pt}{}{n}{k}_{q}$ and $\frac{1}{(q; q)_k}$ agree up to degree $N$.
   - (ii) If $N \le k$ and $N \le n - k$, then the coefficients of $\genfrac{[}{]}{0pt}{}{n}{k}_{q}$ and $\frac{1}{(q; q)_{\infty}}$ agree up to degree $N$.
2. (Limits)
   - (i) For a fixed integer $k \ge 0$,
     $$
     \lim_{n \to \infty} \genfrac{[}{]}{0pt}{}{n}{k}_{q} = \frac{1}{(q; q)_k}.
     $$
   - (ii) Let $m$ be an integer, and for every integer $i \ge m$ let integers $n_i \ge 0$ and $k_i$ be given. Suppose that for every integer $N \ge 0$ there is an integer $K \ge m$ such that $k_i \ge N$ and $n_i - k_i \ge N$ whenever $i \ge K$. Then
     $$
     \lim_{i \to \infty} \genfrac{[}{]}{0pt}{}{n_i}{k_i}_{q} = \frac{1}{(q; q)_{\infty}}.
     $$
3. (Constant distance from the middle) If $j$ is an integer and $r \ge 0$ is an integer, then
   $$
   \lim_{m \to \infty} \genfrac{[}{]}{0pt}{}{2m+r}{m+j}_{q} = \frac{1}{(q; q)_{\infty}}.
   $$
   In particular $\genfrac{[}{]}{0pt}{}{2m}{m+j}_{q}$ and $\genfrac{[}{]}{0pt}{}{2m+1}{m+j}_{q}$ both have limit $\frac{1}{(q; q)_{\infty}}$.
4. (Base $q^d$) Let $d \ge 1$ be an integer. The equalities in (2) and (3) remain true if the values of the $q$-binomial coefficients at $q$ are replaced by the values at $q^d$, and $(q; q)_k$ and $(q; q)_{\infty}$ by $(q^d; q^d)_k$ and $(q^d; q^d)_{\infty}$. For example,
   $$
   \lim_{m \to \infty} \genfrac{[}{]}{0pt}{}{2m}{m+j}_{q^d} = \frac{1}{(q^d; q^d)_{\infty}}.
   $$
:::

## 직관

$\genfrac{[}{]}{0pt}{}{n}{k}$의 $m$차 계수는 세로 $k$, 가로 $n - k$인 상자에 드는 크기 $m$인 분할의 개수입니다. 크기가 $m$인 그림은 행도 열도 $m$개를 넘지 않습니다. 그러니 상자의 가로가 $m$ 이상이면 가로의 제한은 있으나 마나 하고, 세로도 $m$ 이상이면 상자가 아예 없는 것과 같습니다.

$k$를 고정하고 $n$만 키우면 가로의 제한만 사라집니다. 남는 것은 행이 $k$개 이하인 분할을 세는 생성함수이고, 그것이 $\frac{1}{(q; q)_k}$입니다. 두 변을 함께 키우면 모든 분할을 세게 되어 $\frac{1}{(q; q)_{\infty}}$가 됩니다. (1)은 상자의 변의 길이까지의 차수에서는 이미 극한과 같다는 것을 말합니다.

보통의 이항계수 $C(n, 2)$는 $n$이 커지면 한없이 커집니다. q-이항계수에서는 그 큰 수가 여러 차수에 나누어 놓이고, 차수를 하나 정해 두고 보면 그 자리의 계수는 어느 $n$부터 바뀌지 않습니다.

## 증명

:::idea
$k$를 고정한 경우에는 곱 꼴의 등식 $\genfrac{[}{]}{0pt}{}{n}{k}_{q} (q; q)_k = (1 - q^{n-k+1}) \cdots (1 - q^n)$을 쓴다. 오른쪽은 $n - k$차까지 $1$과 계수가 같다. 두 변이 함께 커지는 경우에는 낮은 차수의 계수가 분할의 개수라는 것을 쓴다.
:::

:::hint
두 멱급수의 계수가 $N$차까지 같으면, 같은 멱급수를 곱한 뒤에도 $N$차까지 같다.
:::

:::hint
(4)는 (2)와 (3)의 등식에서 $q$에 $q^d$를 넣어 얻는다. 넣는 대입이 극한을 지킨다는 것과, q-이항계수의 값이 환 준동형으로 옮겨진다는 것을 쓴다.
:::

:::proof
**1의 증명.** $N < 0$이면 조건이 없으므로 $N \ge 0$이라 하자. (i)에서 $N \le n - k$라 하자. [[q-binomial-product-formula|q-이항계수의 곱셈 공식]]의 (1)의 (ii)에 의해
$$
\begin{aligned}
&\genfrac{[}{]}{0pt}{}{n}{k}_{q}\, (q; q)_k \\
&\quad = (1 - q^{n-k+1}) \cdots (1 - q^n)
\end{aligned}
$$
이고, 오른쪽은 길이 $k$인 열의 곱이다. $1 \le i \le k$이면 $n - k + i > N$이므로 $1 - q^{n-k+i}$와 $1$의 계수가 $N$차까지 같다. [[formal-power-series|형식적 멱급수환]]의 (5)의 (iii)을 인수마다 한 번씩 쓰면(길이에 대한 귀납법) 오른쪽의 곱과 $1$의 계수가 $N$차까지 같다. $k = 0$이면 빈 곱 $1$이다. $(q; q)_k$는 가역이므로([[q-shifted-factorial|q-포흐하머 기호]]의 (3)) 양쪽에 그 역원을 곱하고 같은 (5)의 (iii)을 한 번 더 쓰면 (i)을 얻는다.

(ii)에서 $N \le k$, $N \le n - k$라 하고 $0 \le m \le N$이라 하자. [[q-binomial-coefficient|q-이항계수]]의 (1)의 (iv)와 (6)의 (iii)에 의해 $\genfrac{[}{]}{0pt}{}{n}{k}_{q}$의 $m$차 계수는 $m$의 분할의 개수 $\operatorname{pt}(m)$의 $1$의 정수배이고, [[partition-generating-function|분할의 개수와 생성함수]]의 (2)에 의해 $\frac{1}{(q; q)_{\infty}}$의 $m$차 계수도 그렇다.

**2의 증명.** (i) $N \ge 0$이 정수이면 $n \ge N + k$인 모든 $n$에서 (1)의 (i)에 의해 두 원소의 계수가 $N$차까지 같다. [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 (2)에 의해 주장이 성립한다.

(ii) $N \ge 0$이 정수이고 $K$가 가정의 정수라 하자. $i \ge K$이면 $k_i \ge N \ge 0$이고 $n_i - k_i \ge N \ge 0$이므로 $0 \le k_i \le n_i$이다. (1)의 (ii)에 의해 $\genfrac{[}{]}{0pt}{}{n_i}{k_i}_{q}$와 $\frac{1}{(q; q)_{\infty}}$의 계수가 $N$차까지 같다. 다시 계수별 극한의 (2)를 쓴다.

**3의 증명.** $m \ge 0$이면 $2m + r \ge 0$이다. $n_m = 2m + r$, $k_m = m + j$로 두면 $n_m - k_m = m + r - j$이다. $N \ge 0$에 대하여 $K = N + |j|$로 두면 $m \ge K$일 때 $m + j \ge N$이고 $m + r - j \ge N$이다. (2)의 (ii)를 쓴다. $r = 0$, $r = 1$로 두면 끝의 두 경우이다.

**4의 증명.** $f \in R[[{q}]]$에 $f(q^d)$를 대응시키는 함수를 $\theta$라 하자. [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (1)에 의해 $\theta$는 $1$을 $1$로, $q$를 $q^d$로 보내는 환 준동형이므로, q-이항계수의 (1)의 (iii)에 의해 $\theta\bigl( \genfrac{[}{]}{0pt}{}{n}{k}_{q} \bigr) = \genfrac{[}{]}{0pt}{}{n}{k}_{q^d}$이다. [[q-shifted-factorial|q-포흐하머 기호]]의 (7)과 (6)에 의해 $\theta((q; q)_k) = (q^d; q^d)_k$이고 $\theta((q; q)_{\infty}) = (q^d; q^d)_{\infty}$이다. $\theta$는 역원을 역원으로 보내고 계수별 극한을 지킨다(대입의 (2)의 (iv)와 (i)). 그러므로 (2)와 (3)의 등식에 $\theta$를 쓰면 (4)를 얻는다.
:::

## 예시와 반례

:::example[$k = 2$인 경우]
$\frac{1}{(q; q)_2} = \frac{1}{(1 - q)(1 - q^2)} = 1 + q + 2q^2 + 2q^3 + 3q^4 + 3q^5 + \cdots$입니다. 한편 $\genfrac{[}{]}{0pt}{}{4}{2} = 1 + q + 2q^2 + q^3 + q^4$이고 $\genfrac{[}{]}{0pt}{}{5}{2} = 1 + q + 2q^2 + 2q^3 + 2q^4 + q^5 + q^6$입니다. $n = 4$이면 $n - k = 2$차까지, $n = 5$이면 $3$차까지 극한과 계수가 같고 그다음 차수에서 처음으로 달라집니다. $n$이 하나 커질 때마다 맞는 차수가 하나 늘어납니다.
:::

:::example[가운데 q-이항계수]
$\genfrac{[}{]}{0pt}{}{2m}{m}$의 처음 몇 계수를 적으면 다음과 같습니다.

| $m$ | $0$차부터 $7$차까지의 계수 |
|---|---|
| $2$ | $1, 1, 2, 1, 1, 0, 0, 0$ |
| $3$ | $1, 1, 2, 3, 3, 3, 3, 2$ |
| $4$ | $1, 1, 2, 3, 5, 5, 7, 7$ |
| $5$ | $1, 1, 2, 3, 5, 7, 9, 11$ |

$m$차까지는 분할의 개수 $1, 1, 2, 3, 5, 7, 11, 15$와 같습니다. (3)에서 $r = 0$, $j = 0$인 경우입니다.
:::

:::counterexample[한 변만 커지는 열]
(2)의 (ii)에서는 $k_i$와 $n_i - k_i$가 둘 다 커져야 합니다. $n_i = i$, $k_i = i$이면 $k_i$는 한없이 커지지만 $n_i - k_i = 0$이고, 모든 $i$에서 $\genfrac{[}{]}{0pt}{}{i}{i}_{q} = 1$이므로 극한은 $1$입니다. $\frac{1}{(q; q)_{\infty}}$의 $1$차 계수는 $1$이고 $1 \ne 0$이므로 둘은 다릅니다.
:::

:::counterexample[계수의 합의 극한]
$\mathbb{Z}$에서 $\genfrac{[}{]}{0pt}{}{n}{1} = 1 + q + \cdots + q^{n-1}$의 계수의 합은 $n$입니다. 다항식들은 $\frac{1}{1 - q} = 1 + q + q^2 + \cdots$로 계수별로 수렴하지만, 계수의 합은 한없이 커집니다. 계수별 극한의 등식에 $q = 1$을 넣은 식은 이 명제에서 얻을 수 없습니다. 오른쪽은 모든 계수가 $1$인 멱급수여서 더할 계수가 끝나지 않습니다.
:::

## 확인 질문

:::check[$\genfrac{[}{]}{0pt}{}{10}{4}$의 $4$차 계수는 얼마인가?]
$k = 4$이고 $n - k = 6$이므로 (1)의 (ii)를 $N = 4$로 쓸 수 있습니다. $\operatorname{pt}(4) = 5$입니다. $5$차 계수에는 (ii)를 쓸 수 없지만 $5 \le n - k$이므로 (i)은 쓸 수 있습니다. 길이가 $4$ 이하인 $5$의 분할은 $(1^5)$을 뺀 $6$개이므로 $5$차 계수는 $6$입니다.
:::

:::check[$k = 0$이면 (2)의 (i)은 무엇을 말하는가?]
모든 $n$에서 $\genfrac{[}{]}{0pt}{}{n}{0}_{q} = 1$이고 $(q; q)_0$은 빈 곱 $1$이므로, $1$만 이어지는 열의 극한이 $1$이라는 말입니다. 행이 없는 분할은 빈 분할 하나뿐이라는 것과 맞습니다.
:::
