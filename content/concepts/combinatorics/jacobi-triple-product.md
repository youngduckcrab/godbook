---
title: 야코비 삼중곱
title_en: The Jacobi Triple Product
aliases: ["야코비 삼중곱 등식", "야코비의 삼중곱 항등식", "삼중곱 등식", "Jacobi triple product identity", "Jacobi's triple product"]
kind: theorem
field: combinatorics
msc: ["05A30", "33D15", "11F27"]
level: undergrad
summary: "세 무한곱의 곱이 지수가 이차식인 양쪽 무한합과 같다는 야코비 삼중곱을 형식적 멱급수의 등식으로 증명한다. 유한한 꼴에서 극한을 취하고, 밑이 q 의 거듭제곱인 꼴과 곱이 qᵏ 인 두 멱급수의 꼴도 함께 얻는다."
requires: [ring, formal-power-series, summable-family-of-power-series, q-shifted-factorial, field, finite-products-in-a-commutative-ring, finite-jacobi-triple-product, q-binomial-coefficient, coefficientwise-limit, limits-of-q-binomial-coefficients, formal-infinite-product, euler-pentagonal-number-theorem]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.3. Jacobi’s triple product identity, 4.3.1. The identity, (149), Theorem 4.3.1, Theorem 4.3.2, pp. 226–228, 4.3.2. Jacobi implies Euler, pp. 228–230, 4.3.3. Proof of Jacobi’s triple product identity, pp. 230–237; A.3.3. Jacobi’s triple product identity, Exercise A.3.3.2, p. 552; A.3.4. q-binomial coefficients, Exercise A.3.4.10, p. 555"
    checked: original
    note: "출처는 이 등식을 두 환에서 진술한다. Theorem 4.3.1 은 정수 계수의 로랑 다항식환 위의 멱급수환에서, Theorem 4.3.2 는 유리수 위의 로랑 급수환에서 a > 0, a ≥ |b| 인 정수와 유리수 u, v(v ≠ 0)에 대하여 q = ux^a, z = vx^b 로 둔 것이다. (3)의 부등식 조건은 뒤의 것의 조건과 같은 구실을 한다. 227쪽은 앞의 환에서 q 와 z 에 모두 x 를 넣는 대입이 정의되지 않는다는 것을 뜻이 없는 합의 예로 보이고, 반례 '무한합에 나중에 넣는 대입'이 그 종류이다. 4.3.2절은 뒤의 꼴에 q = x³, z = −x 를 넣어 오각수 정리를 얻고, 예시 '$k = 3$, $l = -1$, $u = -1$인 경우'가 밑을 q³ 으로 하여 같은 계산을 한 것이다. 출처의 증명은 이 항목과 다르다. 준위에 전자가 놓인 상태를 에너지와 입자 수로 세어 두 변을 비교하며, 출처는 이 증명이 Borcherds 의 것이라 적는다. 유한한 꼴에서 극한을 취하는 길은 Exercise A.3.4.10 (b)에 문제로 있다. Exercise A.3.3.2 는 부정원이 u, v 인 멱급수환에서 (4)의 부호를 바꾼 것과 같은 꼴의 등식을 묻는다."
  - ref: gasper-q-series-lecture-notes
    loc: "2.2 Jacobi’s triple product identity and theta functions, (2.2.1), p. 10; 3.4 Heine's 2φ1 transformation and summation formulas, p. 19"
    checked: original
    note: "(2.2.1)은 밑이 q² 이고 지수가 k² 인 꼴이다. (3)에서 k = 2, l = −1 로 둔 것에 해당한다. 출처는 수렴하는 급수의 등식으로 적고, 라마누잔의 양쪽 합 공식에서 얻는다. 19쪽은 하이네의 합 공식 (3.4.9)에서도 얻을 수 있다고 하고 다른 책을 가리킨다."
  - ref: afp-partitions-and-q-series
    loc: "jacobi_theta_nome_triple_product_complex, Theta_Functions/Jacobi_Triple_Product.thy:32; ramanujan_theta_triple_product_complex, 같은 파일:425"
    checked: original
    note: "425 행은 라마누잔의 세타 함수로 적은 꼴로, 절댓값이 1 보다 작은 곱을 갖는 두 복소수 a, b 에 대하여 (−a; ab)_∞(−b; ab)_∞(ab; ab)_∞ 와 같다는 것이다. (4)는 이것과 같은 모양의 형식적 멱급수의 등식이다. 형식 증명은 복소함수로 하고 해석적 연속을 쓴다."
  - ref: cohen-introduction-modular-forms
    loc: "3.7 Product Expansions and the Dedekind Eta Function, Theorem 3.27, p. 23, Corollary 3.28, pp. 23–24"
    checked: original
    note: "(2)의 첫째 등식을 0 이 아닌 복소수 u 와 |q| < 1 에 대하여 적고, 오른쪽을 k ≥ 0 에 걸쳐 두 항씩 묶는다. 증명은 u 를 u/q 로 바꾸었을 때의 함수 방정식으로 계수를 정하고 상수 계수가 1 임을 두 특별한 값으로 보이는 길의 개요이다. 이어서 (1/q, q³) 을 넣어 오각수 정리를 얻는데, 예시 '$k = 3$, $l = -1$, $u = -1$인 경우'와 같은 계산이다."
  - ref: defranco-two-squares
    loc: "2 Proof of Jacobi Triple Product, pp. 3–4"
    checked: original
    note: "(3)에서 k = 2, l = −1 로 둔 등식을 다르게 증명한다. 1 − q^{2m} 들의 곱으로 양쪽을 나눈 뒤, 양의 홀수의 유한집합 둘의 쌍을 정수 n 과 모든 항이 짝수인 분할의 쌍에 대응시키는 전단사를 만든다."
  - ref: garvan-dyson-rank-conjectures
    loc: "2. Hecke-Rogers series, (2.3), p. 3"
    checked: original
    note: "(2)의 둘째 등식의 왼쪽을 j(z; q) 로 쓰고 그 등식을 적는다. 증명은 적지 않는다."
  - ref: bal-bhatnagar-partition-frequency
    loc: "Example 4.5, p. 20"
    checked: original
    note: "(3)에서 k = 2, l = −1 로 둔 등식을 삼중곱 등식이라 부르고, z = 1 을 넣어 제곱수의 급수의 곱 꼴을 얻는다. 증명은 적지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$은 단위원을 갖는 가환환([[ring|환]]의 뜻)이고 $R[[{q}]]$는 부정원을 $q$로 쓴 [[formal-power-series|형식적 멱급수환]]이다. 무한한 집합 위의 합은 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 합이고, $a \in R[[{q}]]$와 $k \ge 1$인 정수에 대한 $(a; q^k)_{\infty}$는 [[q-shifted-factorial|q-포흐하머 기호]]의 형식적 무한곱이다. 가역원과 그 정수 거듭제곱은 [[field|가역원]]과 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (8)의 것이다. 아래에 나오는 $q$의 지수는 모두 $0$ 이상인 정수이고, 나오는 족은 모두 합산 가능하다.

1. (야코비 삼중곱) $z$가 $R$의 가역원이면 $R[[{q}]]$에서 다음이 성립한다.
   $$
   \begin{aligned}
   &(q; q)_{\infty}\, (-zq; q)_{\infty}\, (-z^{-1}; q)_{\infty} \\
   &\quad = \sum_{n \in \mathbb{Z}} z^n q^{n(n+1)/2}
   \end{aligned}
   $$
2. (부호를 바꾼 꼴) $z$가 $R$의 가역원이면 다음이 성립한다.
   $$
   \begin{aligned}
   &(q; q)_{\infty}\, (zq; q)_{\infty}\, (z^{-1}; q)_{\infty} \\
   &\quad = \sum_{n \in \mathbb{Z}} (-1)^n z^n q^{n(n+1)/2}, \\
   &(q; q)_{\infty}\, (z; q)_{\infty}\, (z^{-1}q; q)_{\infty} \\
   &\quad = \sum_{n \in \mathbb{Z}} (-1)^n z^n q^{n(n-1)/2}
   \end{aligned}
   $$
3. (밑이 $q^k$인 꼴) $k \ge 1$이고 $-k \le l \le 0$인 정수 $k$, $l$과 $R$의 가역원 $u$에 대하여 다음이 성립한다.
   $$
   \begin{aligned}
   &(q^k; q^k)_{\infty}\, (-uq^{k+l}; q^k)_{\infty} \\
   &\qquad \cdot (-u^{-1}q^{-l}; q^k)_{\infty} \\
   &\quad = \sum_{n \in \mathbb{Z}} u^n q^{kn(n+1)/2 + ln}
   \end{aligned}
   $$
   왼쪽은 $j \ge 1$에 걸친
   $$
   \begin{aligned}
   &(1 - q^{kj})(1 + uq^{kj+l}) \\
   &\quad \cdot (1 + u^{-1}q^{k(j-1)-l})
   \end{aligned}
   $$
   의 형식적 무한곱과 같다.
4. (곱이 $q^k$인 두 원소) $k \ge 1$인 정수이고 $x, y \in R[[{q}]]$가 $xy = q^k$를 만족하면 다음이 성립한다.
   $$
   \begin{aligned}
   &(q^k; q^k)_{\infty}\, (-x; q^k)_{\infty}\, (-y; q^k)_{\infty} \\
   &\quad = \sum_{n \ge 0} x^n q^{kn(n-1)/2} \\
   &\qquad + \sum_{n \ge 1} y^n q^{kn(n-1)/2}
   \end{aligned}
   $$
:::

:::english
$R$ is a commutative ring with unity (in the sense of the entry on rings) and $R[[{q}]]$ is the ring of formal power series with the indeterminate written $q$. Sums over infinite sets are sums of summable families of power series, and for $a \in R[[{q}]]$ and an integer $k \ge 1$, $(a; q^k)_{\infty}$ is the formal infinite product of the entry on the $q$-Pochhammer symbol. Units and their integer powers are as in the entries on fields and on finite products in a commutative ring, (8). All exponents of $q$ below are integers $\ge 0$, and all families that occur are summable.

1. (The Jacobi triple product) If $z$ is a unit of $R$, then in $R[[{q}]]$
   $$
   \begin{aligned}
   &(q; q)_{\infty}\, (-zq; q)_{\infty}\, (-z^{-1}; q)_{\infty} \\
   &\quad = \sum_{n \in \mathbb{Z}} z^n q^{n(n+1)/2}.
   \end{aligned}
   $$
2. (Forms with changed signs) If $z$ is a unit of $R$, then
   $$
   \begin{aligned}
   &(q; q)_{\infty}\, (zq; q)_{\infty}\, (z^{-1}; q)_{\infty} \\
   &\quad = \sum_{n \in \mathbb{Z}} (-1)^n z^n q^{n(n+1)/2}, \\
   &(q; q)_{\infty}\, (z; q)_{\infty}\, (z^{-1}q; q)_{\infty} \\
   &\quad = \sum_{n \in \mathbb{Z}} (-1)^n z^n q^{n(n-1)/2}.
   \end{aligned}
   $$
3. (Base $q^k$) For integers $k \ge 1$ and $l$ with $-k \le l \le 0$ and a unit $u$ of $R$,
   $$
   \begin{aligned}
   &(q^k; q^k)_{\infty}\, (-uq^{k+l}; q^k)_{\infty} \\
   &\qquad \cdot (-u^{-1}q^{-l}; q^k)_{\infty} \\
   &\quad = \sum_{n \in \mathbb{Z}} u^n q^{kn(n+1)/2 + ln}.
   \end{aligned}
   $$
   The left-hand side equals the formal infinite product over $j \ge 1$ of
   $$
   \begin{aligned}
   &(1 - q^{kj})(1 + uq^{kj+l}) \\
   &\quad \cdot (1 + u^{-1}q^{k(j-1)-l}).
   \end{aligned}
   $$
4. (Two elements with product $q^k$) If $k \ge 1$ is an integer and $x, y \in R[[{q}]]$ satisfy $xy = q^k$, then
   $$
   \begin{aligned}
   &(q^k; q^k)_{\infty}\, (-x; q^k)_{\infty}\, (-y; q^k)_{\infty} \\
   &\quad = \sum_{n \ge 0} x^n q^{kn(n-1)/2} \\
   &\qquad + \sum_{n \ge 1} y^n q^{kn(n-1)/2}.
   \end{aligned}
   $$
:::

## 직관

곱 $(-zq; q)_{\infty} (-z^{-1}; q)_{\infty}$를 펼치면 $z^n$마다 멱급수가 하나씩 계수로 붙습니다. 유한한 곱에서는 그 계수가 $q^{n(n+1)/2}$에 q-이항계수 하나를 곱한 것이었습니다([[finite-jacobi-triple-product|유한한 꼴]]). 곱을 길게 늘이면 그 q-이항계수들이 $n$에 상관없이 모두 $\frac{1}{(q; q)_{\infty}}$로 갑니다. 그래서 $(q; q)_{\infty}$를 곱해 주면 $z^n$마다 $q$의 거듭제곱 하나만 남습니다. 세 번째 곱 $(q; q)_{\infty}$는 이 공통 인수를 지우려고 들어 있습니다.

오른쪽의 멱급수는 지수가 $0, 1, 3, 6, 10, \dots$처럼 드문드문한 자리에만 항이 있습니다. 왼쪽의 세 무한곱을 차례로 펼쳐서는 이 많은 계수가 $0$이 된다는 것이 보이지 않습니다. $z$에 무엇을 넣는지, 밑과 지수를 어떻게 잡는지에 따라 오각수, 제곱수, 삼각수가 지수로 나옵니다.

(3)과 (4)를 따로 적은 데에는 까닭이 있습니다. (1)의 $z$는 $R$의 원소, 곧 상수이므로 $q$의 거듭제곱을 넣을 수 없습니다. $z = uq^{l}$처럼 $q$가 섞인 것을 쓰려면 유한한 꼴에서 먼저 넣고 나서 극한을 취해야 합니다. (4)는 넣을 수 있는 것을 가장 넓게 적은 꼴이고 (1)–(3)은 모두 (4)의 경우입니다.

## 증명

:::idea
(4)를 먼저 증명한다. 유한한 꼴의 (1)을 환 $R[[{q}]]$에서 $Q = q^k$로 쓰고 $l = m$으로 두어 $m$을 키운다. 왼쪽은 무한곱으로, 오른쪽의 q-이항계수는 모두 $\frac{1}{(q^k; q^k)_{\infty}}$로 간다.
:::

:::hint
오른쪽의 두 합을 $\mathbb{Z}$로 번호를 붙인 족 하나로 보고 항별 극한을 쓴다. $|n| \ge 2$이면 $n$번째 항에는 $q$의 지수가 $|n| - 1$ 이상인 거듭제곱이 곱해져 있다.
:::

:::hint
(3)은 (4)에서 $x = uq^{k+l}$, $y = u^{-1}q^{-l}$로 둔 것이다.
:::

:::proof
**4의 증명.** $Q = q^k$로 둔다. $n \in \mathbb{Z}$마다 $c_n \in R[[{q}]]$를
$$
c_n =
\begin{cases}
x^n q^{kn(n-1)/2} & (n \ge 0), \\
y^{-n} q^{kn(n+1)/2} & (n < 0)
\end{cases}
$$
로 정한다. $n < 0$일 때 $n' = -n$으로 쓰면 $c_n = y^{n'} q^{kn'(n'-1)/2}$이다. $m \ge 0$인 정수마다 [[finite-jacobi-triple-product|야코비 삼중곱의 유한한 꼴]]의 (1)을 환 $S = R[[{q}]]$와 $l = m$에 쓰면
$$
\begin{aligned}
&(-x; q^k)_m\, (-y; q^k)_m \\
&\quad = \sum_{n \in \mathbb{Z}} c_n \genfrac{[}{]}{0pt}{}{2m}{m+n}_{q^k}
\end{aligned}
$$
이다. 이것을 아래에서 유한한 등식이라 부른다. $n > m$이거나 $n < -m$이면 q-이항계수가 $0$이므로 오른쪽은 유한 합과 같다([[q-binomial-coefficient|q-이항계수]]의 (2)와 합산 가능한 족의 (1), (3)의 (ii)).

$m \to \infty$일 때 왼쪽은 [[q-shifted-factorial|q-포흐하머 기호]]의 (2)와 [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 (4)에 의해 $(-x; q^k)_{\infty} (-y; q^k)_{\infty}$로 계수별로 수렴한다.

오른쪽에 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (7)을 쓴다. $n$을 고정하면 [[limits-of-q-binomial-coefficients|q-이항계수의 계수별 극한]]의 (4)에 의해 $\genfrac{[}{]}{0pt}{}{2m}{m+n}_{q^k}$은 $\frac{1}{(q^k; q^k)_{\infty}}$로 수렴하므로, $c_n$을 곱한 것은 $c_n \cdot \frac{1}{(q^k; q^k)_{\infty}}$로 수렴한다. 이것이 조건 (가)이다. 조건 (나)를 보이려고 $N \ge 0$이 정수라 하고 $E = \{n \in \mathbb{Z} : |n| \le N + 1\}$로 두자. $n \in \mathbb{Z} - E$이면 $|n| \ge N + 2 \ge 2$이고, $c_n$은 $q$의
$$
k \cdot \frac{|n|(|n| - 1)}{2} \ge |n| - 1 \ge N + 1
$$
제곱의 배수이다. 그러므로 모든 $m$에서 $c_n \genfrac{[}{]}{0pt}{}{2m}{m+n}_{q^k}$의 $N$차까지의 계수는 모두 $0$이다([[formal-power-series|형식적 멱급수환]]의 (4)). 따라서 (7)에 의해 $\bigl( c_n \cdot \frac{1}{(q^k; q^k)_{\infty}} \bigr)_{n \in \mathbb{Z}}$는 합산 가능하고 유한한 등식의 오른쪽은 그 합으로 수렴한다. 같은 $E$에서 $c_n$의 $N$차까지의 계수도 $0$이므로 $(c_n)_{n \in \mathbb{Z}}$도 합산 가능하고((2)의 (i)), (5)의 (ii)에 의해
$$
\begin{aligned}
&(-x; q^k)_{\infty}\, (-y; q^k)_{\infty} \\
&\quad = \frac{1}{(q^k; q^k)_{\infty}} \sum_{n \in \mathbb{Z}} c_n
\end{aligned}
$$
이다. 양쪽에 $(q^k; q^k)_{\infty}$를 곱하고, $\mathbb{Z}$를 $n \ge 0$인 것과 $n < 0$인 것으로 나눈 뒤 뒤의 합에서 $n$을 $-n$으로 바꾸면(합산 가능한 족의 (4)와 (3)의 (i)) (4)이다.

**3의 증명.** $x = uq^{k+l}$, $y = u^{-1}q^{-l}$로 둔다. $k + l \ge 0$이고 $-l \ge 0$이므로 둘 다 $R[[{q}]]$의 원소이고 $xy = q^k$이다. $n \ge 0$이면
$$
\begin{aligned}
x^n q^{kn(n-1)/2} &= u^n q^{kn + ln + kn(n-1)/2} \\
&= u^n q^{kn(n+1)/2 + ln}
\end{aligned}
$$
이다. $n \ge 1$이면
$$
\begin{aligned}
&y^n q^{kn(n-1)/2} = u^{-n} q^{kn(n-1)/2 - ln} \\
&\quad = u^{-n} q^{k(-n)(-n+1)/2 + l(-n)}
\end{aligned}
$$
이다. 곧 (4)의 두 합은 $\sum_{n \in \mathbb{Z}} u^n q^{kn(n+1)/2 + ln}$에서 $n \ge 0$인 부분과 $n < 0$인 부분이고, 지수가 모두 $0$ 이상이라는 것도 함께 보였다. 진술의 마지막 문장은 세 무한곱의 $j$번째 인수가 차례로 $1 - q^{kj}$, $1 + uq^{k+l+k(j-1)}$, $1 + u^{-1}q^{-l+k(j-1)}$이므로 [[formal-infinite-product|형식적 무한곱]]의 (5)에서 나온다.

**1과 2의 증명.** (1)은 (3)에서 $k = 1$, $l = 0$, $u = z$로 둔 것이다. (2)의 첫 등식은 (1)의 $z$에 가역원 $-z$를 넣은 것이다. $(-z)^n = (-1)^n z^n$이고 $-(-z)^{-1} = z^{-1}$이다. 첫 등식의 $z$에 $z^{-1}$을 넣으면
$$
\begin{aligned}
&(q; q)_{\infty}\, (z^{-1}q; q)_{\infty}\, (z; q)_{\infty} \\
&\quad = \sum_{n \in \mathbb{Z}} (-1)^n z^{-n} q^{n(n+1)/2}
\end{aligned}
$$
이고, 합의 $n$을 $-n$으로 바꾸면 둘째 등식이다.
:::

## 예시와 반례

:::example[$z = 1$인 경우]
(1)에 $z = 1$을 넣으면 오른쪽은 $\sum_{n \in \mathbb{Z}} q^{n(n+1)/2} = 2(1 + q + q^3 + q^6 + q^{10} + \cdots)$입니다. $n$과 $-n - 1$의 지수가 같아서 항이 둘씩 겹칩니다. 왼쪽은 $(-1; q)_{\infty} = 2(-q; q)_{\infty}$이므로 $2(q; q)_{\infty}(-q; q)_{\infty}^2$입니다.
:::

:::example[$k = 3$, $l = -1$, $u = -1$인 경우]
(3)의 왼쪽은 $(q^3; q^3)_{\infty} (q^2; q^3)_{\infty} (q; q^3)_{\infty}$이고, 번호를 $3$으로 나눈 나머지로 묶으면 $(q; q)_{\infty}$입니다. 오른쪽의 지수는 $\frac{3n(n+1)}{2} - n = \frac{n(3n+1)}{2}$입니다. 따라서
$$
(q; q)_{\infty} = \sum_{n \in \mathbb{Z}} (-1)^n q^{n(3n+1)/2}
$$
입니다. $n$을 $-n$으로 바꾸면 [[euler-pentagonal-number-theorem|오일러의 오각수 정리]]이고, 분할의 대합을 쓰지 않은 증명입니다.
:::

:::counterexample[무한합에 나중에 넣는 대입]
(1)을 $z$에 관한 항등식으로 보고 $z$ 자리에 $q^{-2}$을 넣고 싶을 수 있습니다. $q$는 $R[[{q}]]$의 가역원이 아니므로 이 식은 $R[[{q}]]$에서 뜻이 없습니다. 지수만 형식적으로 따라가 보아도 $n(n+1)/2 - 2n$은 $n = 1$에서 $-1$이 되어 멱급수의 항이 아닙니다. (3)의 조건 $-k \le l \le 0$은 바로 $k + l$과 $-l$, 곧 두 곱의 첫 지수가 음수가 되지 않게 하는 조건입니다.
:::

:::counterexample[가역이 아닌 $z$]
$R = \mathbb{Z}$에서 (1)에 쓸 수 있는 $z$는 $1$과 $-1$뿐입니다. $z = 2$이면 $z^{-1}$이 없습니다. $R = \mathbb{Q}$로 옮기면 $2$도 가역이고, 이때 등식의 상수항은 왼쪽에서 $1 + 2^{-1}$이고 오른쪽에서 $n = 0$과 $n = -1$의 항을 더한 $1 + 2^{-1}$입니다.
:::

## 확인 질문

:::check[(1)에 $z = -1$을 넣으면 무엇이 되는가?]
왼쪽의 $(-z^{-1}; q)_{\infty} = (1; q)_{\infty}$에 $1 - 1 = 0$인 인수가 있으므로 왼쪽은 $0$입니다. 오른쪽은 $\sum_{n \in \mathbb{Z}} (-1)^n q^{n(n+1)/2}$이고, $n$과 $-n - 1$의 항이 지수는 같고 부호가 반대여서 모두 지워집니다. 양쪽이 $0 = 0$이 됩니다.
:::

:::check[(3)에서 $k = 4$, $l = -1$이면 왼쪽의 세 곱은 무엇이고 오른쪽의 지수는 무엇인가?]
왼쪽은 $(q^4; q^4)_{\infty}$, $(-uq^3; q^4)_{\infty}$, $(-u^{-1}q; q^4)_{\infty}$의 곱입니다. 오른쪽의 지수는 $2n(n + 1) - n = n(2n + 1)$이고, $n = 0, -1, 1, -2, 2$에서 차례로 $0, 1, 3, 6, 10$입니다. 삼각수가 한 번씩 나옵니다.
:::
