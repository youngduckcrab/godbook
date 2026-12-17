---
title: 지표를 곱한 폰 망골트 항등식
title_en: Twisted von Mangoldt Identities
aliases: [지표를 곱한 폰 망골트 함수, χ(n)Λ(n) 의 항등식, χΛ = χμ ∗ χln, twisted von Mangoldt function, Dirichlet-weighted von Mangoldt sum]
kind: theorem
field: number-theory
msc: ["11N13", "11A25"]
level: undergrad
summary: 법 q 의 디리클레 지표 χ 에서 χ(n)Λ(n) 은 약수 d 에 대한 μ(d)χ(d)·χ(n/d) ln(n/d) 의 합이고, n 이 x 이하인 χ(n)Λ(n)/n 의 합은 d 에 대한 μ(d)χ(d)/d 와 x/d 까지의 χ(m) ln m/m 의 부분합의 곱의 합이다. ln(n/d) 를 ln(x/d) 로 바꾸면 n = 1 에서만 ln x 가 더해지고, 그 합은 x/d 까지의 χ(m)/m 의 부분합으로 쓰인다.
requires: [real-number-arithmetic, order-properties-of-reals, floor-function, natural-logarithm, laws-of-logarithm, divisor-pairs, sum-over-a-finite-set, complex-field, group-homomorphism, complex-finite-sum, sum-over-a-finite-set-in-an-abelian-group, arithmetic-function, mobius-function, von-mangoldt-function, dirichlet-character, rearranging-sums-over-hyperbola-region]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:413788, dchrvmasumlem1; set.mm:413847, dchrvmasum2lem; set.mm:413897, dchrvmasum2if"
    checked: original
    note: "dchrvmasumlem1(set.mm:413788)의 주석(413785–413787)은 'An alternative expression for a Dirichlet-weighted von Mangoldt sum in terms of the M&ouml;bius function' 이라 하고 이것을 Shapiro 의 책의 Equation 9.4.11 이라 적는다(이 번호는 set.mm 주석이 적는 것이고 이 사이트는 책에서 확인하지 못했다). 진술은 양의 실수 A 에서 Σ_{n=1}^{⌊A⌋} X(n)Λ(n)/n = Σ_{d=1}^{⌊A⌋} (X(d)μ(d)/d) Σ_{m=1}^{⌊A/d⌋} X(m) log m/m 이고(X 는 지표의 값), 이 항목의 (2)와 같은 식이다. dchrvmasum2lem(set.mm:413847)은 가정 1 ≤ A(dchrvmasum2.2, 413842) 아래에서 log A = Σ_{d=1}^{⌊A⌋} (X(d)μ(d)/d) Σ_{m=1}^{⌊A/d⌋} X(m) log((A/d)/m)/m 이고, 주석(413843–413846)은 이것을 'an expression for log x remarkably similar to' dchrvmasumlem1 의 식이라 하며 Lemma 9.4.3 의 일부라 적는다. dchrvmasum2if(set.mm:413897)는 주석(413895–413896)이 'Combine the results of ~ dchrvmasumlem1 and ~ dchrvmasum2lem inside a conditional' 이라 하는 대로, 명제 ps 에 따라 Σ_{n=1}^{⌊A⌋} X(n)Λ(n)/n + if(ps, log A, 0) = Σ_{d=1}^{⌊A⌋} (X(d)μ(d)/d) Σ_{m=1}^{⌊A/d⌋} X(m) log(if(ps, A/d, m))/m 이다. ps 가 참이면 안쪽의 log 가 log(A/d) 가 되어 이 항목의 (4)의 둘째 등식(ln x + 합 = 오른쪽)과 같은 식이다. (1)과 (3)은 이 항목이 (2)와 (4)를 얻으려고 값마다 진술한 것이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. set.mm 의 근거 줄과 폰 망골트 합의 어림을 수치로 확인"
updated: 2026-12-17
---

:::statement
$q$는 자연수이다. $\mathfrak{X}_q$와 그 성질의 번호는 [[dirichlet-character|법 q 의 디리클레 지표]]의 것이고, 폰 망골트 함수 $\Lambda$는 [[von-mangoldt-function|폰 망골트 함수]], 뫼비우스 함수 $\mu$는 [[mobius-function|뫼비우스 함수]], 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이다. $\operatorname{Div}(n)$, $\operatorname{Div}_2(n)$과 약수 위의 실수의 합 $\sum_{d \mid n}$은 [[divisor-pairs|약수의 쌍]]의 것이고, 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. 복소수의 유한 합 $\sum_{k=m}^{n}$은 [[complex-finite-sum|복소수의 유한 합]], 유한집합 위의 복소수의 합 $\sum_{(a, b) \in \operatorname{Div}_2(n)}$, $\sum_{d \in \operatorname{Div}(n)}$은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고 체 $\mathbb{C}$의 덧셈군에서 계산한다. 복소수 자리에 쓴 실수는 [[complex-field|복소수체]]의 (3)의 약속대로 $\iota$로 옮긴 것으로 읽는다. 예컨대 $\chi(n)\Lambda(n)/n$은 $\chi(n)\,\iota\bigl(\Lambda(n)/n\bigr)$이다.

다음이 성립한다. 아래에서 $\chi \in \mathfrak{X}_q$이고 $n$은 자연수이다.

1. (값마다의 항등식) 다음이 성립한다. $d \in \operatorname{Div}(n)$이면 $n/d$는 자연수이다.
   $$
   \begin{aligned}
   &\chi(n)\Lambda(n) \\
   &\quad = \sum_{(d, m) \in \operatorname{Div}_2(n)} \Bigl(\mu(d)\chi(d) \\
   &\qquad\qquad \cdot \chi(m) \ln m\Bigr) \\
   &\quad = \sum_{d \in \operatorname{Div}(n)} \Bigl(\mu(d)\chi(d) \\
   &\qquad\qquad \cdot \chi(n/d) \ln(n/d)\Bigr)
   \end{aligned}
   $$
2. ($x$ 이하에서 더한 꼴) $0 \le x$인 실수 $x$에서
   $$
   \begin{aligned}
   &\sum_{n=1}^{\lfloor x \rfloor} \frac{\chi(n)\Lambda(n)}{n} \\
   &\quad = \sum_{d=1}^{\lfloor x \rfloor} \frac{\mu(d)\chi(d)}{d} \\
   &\qquad \cdot \sum_{m=1}^{\lfloor x/d \rfloor} \frac{\chi(m) \ln m}{m}
   \end{aligned}
   $$
   이다. 오른쪽은 $1 \le d \le \lfloor x \rfloor$인 정수 $d$에서 정해진 항 $\dfrac{\mu(d)\chi(d)}{d} \sum_{m=1}^{\lfloor x/d \rfloor} \dfrac{\chi(m) \ln m}{m}$의 합이다. $x < 1$이면 두 수는 모두 $0$이다.
3. (로그 꼴) $x$가 양의 실수이면 다음이 성립한다. 이것은 실수 사이의 등식이다.
   $$
   \begin{aligned}
   &\sum_{d \mid n} \mu(d) \ln \frac{x}{d} \\
   &\quad = \begin{cases} \ln x & (n = 1), \\ \Lambda(n) & (n \ge 2) \end{cases}
   \end{aligned}
   $$
4. (로그 꼴을 $x$ 이하에서 더한 꼴) $1 \le x$인 실수 $x$에서 다음 세 수는 같다.
   $$
   \begin{aligned}
   &\sum_{n=1}^{\lfloor x \rfloor} \frac{\chi(n)}{n} \sum_{d \mid n} \mu(d) \ln \frac{x}{d}, \\
   &\ln x + \sum_{n=1}^{\lfloor x \rfloor} \frac{\chi(n)\Lambda(n)}{n}, \\
   &\sum_{d=1}^{\lfloor x \rfloor} \frac{\mu(d)\chi(d)}{d} \ln \frac{x}{d} \sum_{m=1}^{\lfloor x/d \rfloor} \frac{\chi(m)}{m}
   \end{aligned}
   $$
   첫째 수의 안쪽 합은 (3)의 실수이고, 셋째 수는 $1 \le d \le \lfloor x \rfloor$인 정수 $d$에서 정해진 항의 합이다.
:::

:::english
Let $q$ be a natural number. $\mathfrak{X}_q$, $\Lambda$, $\mu$, $\ln$, $\operatorname{Div}(n)$, $\operatorname{Div}_2(n)$, real divisor sums $\sum_{d \mid n}$, the floor, complex finite sums and complex sums over finite sets are those of the corresponding entries. A real number written where a complex number is expected stands for its image under $\iota$. Let $\chi \in \mathfrak{X}_q$ and let $n$ be a natural number.

1. (Pointwise identity) $\chi(n)\Lambda(n) = \sum_{(d, m) \in \operatorname{Div}_2(n)} \mu(d)\chi(d)\,\chi(m) \ln m$, and this equals $\sum_{d \in \operatorname{Div}(n)} \mu(d)\chi(d)\,\chi(n/d) \ln(n/d)$.
2. (Summed up to $x$) For real $x \ge 0$,
   $$
   \begin{aligned}
   &\sum_{n=1}^{\lfloor x \rfloor} \frac{\chi(n)\Lambda(n)}{n} \\
   &\quad = \sum_{d=1}^{\lfloor x \rfloor} \frac{\mu(d)\chi(d)}{d} \\
   &\qquad \cdot \sum_{m=1}^{\lfloor x/d \rfloor} \frac{\chi(m) \ln m}{m},
   \end{aligned}
   $$
   and both are $0$ when $x < 1$.
3. (Logarithmic form) For real $x > 0$, $\sum_{d \mid n} \mu(d) \ln(x/d)$ equals $\ln x$ if $n = 1$ and $\Lambda(n)$ if $n \ge 2$.
4. (Logarithmic form summed up to $x$) For real $x \ge 1$, the three numbers
   $\sum_{n=1}^{\lfloor x \rfloor} \frac{\chi(n)}{n} \sum_{d \mid n} \mu(d) \ln \frac{x}{d}$, $\ln x + \sum_{n=1}^{\lfloor x \rfloor} \frac{\chi(n)\Lambda(n)}{n}$ and $\sum_{d=1}^{\lfloor x \rfloor} \frac{\mu(d)\chi(d)}{d} \ln \frac{x}{d} \sum_{m=1}^{\lfloor x/d \rfloor} \frac{\chi(m)}{m}$ are equal.
:::

## 직관

[[von-mangoldt-function|폰 망골트 함수]]의 (3)은 $\Lambda(n)$이 약수 $d$에 대한 $\mu(d)\ln(n/d)$의 합이라는 것, 곧 $\Lambda = \mu \ast \ln$입니다. 디리클레 지표는 $\chi(n) = \chi(d)\chi(n/d)$처럼 곱을 곱으로 보내므로, 이 식의 양변에 $\chi(n)$을 곱하면 그 $\chi(n)$을 약수의 쌍 $(d, n/d)$의 두 성분에 나누어 실을 수 있습니다. 그것이 (1)입니다. $1/n = (1/d)(1/(n/d))$도 같은 성질을 가지므로 $1/n$을 더 곱해도 두 성분에 나뉩니다.

(2)는 (1)을 $n \le x$에서 더한 뒤, 곱이 $x$ 이하인 쌍 $(d, m)$ 전체 위의 합을 첫째 성분 $d$로 묶은 것입니다. 그러면 안쪽에는 $\chi(m)\ln m/m$의 부분합이 $x/d$까지 남고, 바깥에는 $\mu(d)\chi(d)/d$가 곱해집니다. 왼쪽은 $\Lambda$가 들어 있어 직접 다루기 어렵지만, 오른쪽의 안쪽 합은 소수와 상관없는 부분합이라 따로 어림할 수 있는 꼴입니다.

(3)과 (4)는 $\ln(n/d)$를 $\ln(x/d)$로 바꾼 쌍둥이 식입니다. $\ln(x/d) = \ln(n/d) + \ln(x/n)$이고 $\sum_{d \mid n} \mu(d)$는 $n = 1$에서만 $0$이 아니므로, 바꾼 차이는 $n = 1$의 항 $\ln x$ 하나뿐입니다. 그래서 (4)에서 $\Lambda$의 합에 $\ln x$가 더해지고, 오른쪽의 안쪽 합은 로그가 빠진 $\chi(m)/m$의 부분합이 됩니다.

## 증명

:::idea
(1)은 폰 망골트 함수의 (3)을 $\iota$로 옮겨 $\chi(n)$을 곱하고, $\chi(n) = \chi(d)\chi(n/d)$를 쓴 것입니다. (2)와 (4)는 값마다의 식에 $1/n$을 곱해 약수의 쌍 위의 합으로 쓰고, 곱이 $x$ 이하인 쌍의 집합 $H(x)$ 위의 합을 첫째 성분으로 묶는 [[rearranging-sums-over-hyperbola-region|곱이 x 이하인 쌍 위의 복소수 합]]의 (1)을 씁니다. (3)은 $\ln(x/d) = \ln x - \ln d$와 뫼비우스 함수의 (1)입니다.
:::

:::hint
$(d, m) \in \operatorname{Div}_2(n)$이면 $dm = n$이므로 $\chi(n) = \chi(d)\chi(m)$이고 $1/n = (1/d)(1/m)$입니다.
:::

:::hint
(4)의 첫째 등식: $n = 1$의 항은 (3)에 의해 $\chi(1)\ln x = \ln x$이고, $n \ge 2$의 항은 $\chi(n)\Lambda(n)/n$이며, $\Lambda(1) = 0$입니다.
:::

:::proof
유한집합 위의 복소수의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 번호를 "집합 합의"로, 복소수의 유한 합은 [[complex-finite-sum|복소수의 유한 합]]의 번호를 "유한 합의"로, 디리클레 지표는 [[dirichlet-character|법 q 의 디리클레 지표]]의 번호를 "지표의"로, [[rearranging-sums-over-hyperbola-region|곱이 x 이하인 쌍 위의 복소수 합]]의 번호를 "쌍 위의 합의"로 인용한다. 약수 위의 실수의 합 $\sum_{d \mid n} F(d) = \sum_{d \in \operatorname{Div}(n)} F(d)$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 합이고, 집합 합의 (2)의 (ii)에 의해 덧셈군 $(\mathbb{R}, +)$에서 만든 합과 같다. [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 덧셈군 $(\mathbb{R}, +)$에서 $\mathbb{C}$의 덧셈군으로의 [[group-homomorphism|군 준동형]]이고 곱을 곱으로 보낸다. 그래서 집합 합의 (5)의 (i)에 의해, 실수 $F(d)$에 대하여
$$
\iota\Bigl(\sum_{d \mid n} F(d)\Bigr) = \sum_{d \in \operatorname{Div}(n)} \iota\bigl(F(d)\bigr)
$$
이다. 이 등식을 (가)라 부른다.

**(1).** [[von-mangoldt-function|폰 망골트 함수]]의 (3)에 의해 $\Lambda(n) = \sum_{d \mid n} \mu(d) \ln(n/d)$이다. 여기서 [[divisor-pairs|약수의 쌍]]의 (2)의 (i)에 의해 $d \in \operatorname{Div}(n)$이면 $n/d$는 자연수이고 $d \cdot (n/d) = n$이다. (가)와 $\iota$가 곱을 곱으로 보낸다는 것에 의해
$$
\iota\bigl(\Lambda(n)\bigr) = \sum_{d \in \operatorname{Div}(n)} \iota\bigl(\mu(d)\bigr)\,\iota\bigl(\ln(n/d)\bigr)
$$
이다. 양변에 $\chi(n)$을 곱하면 집합 합의 (6)의 (i)(환 $\mathbb{C}$)에 의해 오른쪽은 $\sum_{d \in \operatorname{Div}(n)} \chi(n)\,\iota(\mu(d))\,\iota(\ln(n/d))$가 된다. $d \in \operatorname{Div}(n)$마다 지표의 (2)의 (iv)에 의해 $\chi(n) = \chi\bigl(d \cdot (n/d)\bigr) = \chi(d)\chi(n/d)$이고, $\mathbb{C}$의 곱셈은 가환이므로 각 항은 $\mu(d)\chi(d) \cdot \chi(n/d)\ln(n/d)$이다. 이것이 둘째 등식이다.

첫째 등식: 함수 $t : \mathbb{N} \times \mathbb{N} \to \mathbb{C}$를 $t(a, b) = \mu(a)\chi(a) \cdot \chi(b) \ln b$로 두면, 쌍 위의 합의 (3)에 의해 $\sum_{(a, b) \in \operatorname{Div}_2(n)} t(a, b) = \sum_{d \in \operatorname{Div}(n)} t(d, n/d)$이고, 오른쪽은 방금 얻은 둘째 줄이다.

**(2).** $N = \lfloor x \rfloor$로 두고, 함수 $t : \mathbb{N} \times \mathbb{N} \to \mathbb{C}$를
$$
t(a, b) = \frac{\mu(a)\chi(a)}{a} \cdot \frac{\chi(b)\ln b}{b}
$$
로 둔다. $1 \le n \le N$인 정수 $n$을 잡자. (1)의 첫째 줄의 양변에 $\iota(1/n)$을 곱하면 집합 합의 (6)의 (i)에 의해, $\chi(n)\Lambda(n)/n$은 $(d, m) \in \operatorname{Div}_2(n)$에서 정해진 항 $\mu(d)\chi(d) \cdot \chi(m) \ln m \cdot (1/n)$의 합이다. $(d, m) \in \operatorname{Div}_2(n)$이면 $dm = n$이므로 실수의 계산으로 $1/n = (1/d)(1/m)$이고, 따라서 오른쪽의 각 항은 $t(d, m)$이다. 유한 합의 (1)의 마지막 문장에 의해
$$
\begin{aligned}
&\sum_{n=1}^{N} \frac{\chi(n)\Lambda(n)}{n} \\
&\quad = \sum_{n=1}^{N} \sum_{(d, m) \in \operatorname{Div}_2(n)} t(d, m)
\end{aligned}
$$
이다. 쌍 위의 합의 (1)의 (ii)의 첫째 등식과 둘째 등식에 의해 오른쪽은 $\sum_{(d, m) \in H(x)} t(d, m)$이고 이것은 $\sum_{d=1}^{N} \sum_{m=1}^{\lfloor x/d \rfloor} t(d, m)$이다. $1 \le d \le N$마다 유한 합의 (4)(선형성, $w_k = 0$)에 의해
$$
\begin{aligned}
&\sum_{m=1}^{\lfloor x/d \rfloor} t(d, m) \\
&\quad = \frac{\mu(d)\chi(d)}{d} \sum_{m=1}^{\lfloor x/d \rfloor} \frac{\chi(m)\ln m}{m}
\end{aligned}
$$
이고, 유한 합의 (1)의 마지막 문장으로 (2)의 등식을 얻는다. $x < 1$이면 [[floor-function|바닥 함수]]의 (1)에 의해 $N = 0$이고, 유한 합의 (2)에 의해 두 수는 빈 합 $0$이다.

**(3).** $d \in \operatorname{Div}(n)$이면 $x$와 $d$가 양수이므로 $x/d$는 양수이고, [[laws-of-logarithm|로그의 법칙]]의 (2)에 의해 $\ln(x/d) = \ln x - \ln d$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i)에 의해
$$
\begin{aligned}
&\sum_{d \mid n} \mu(d) \ln \frac{x}{d} \\
&\quad = \ln x \sum_{d \mid n} \mu(d) - \sum_{d \mid n} \mu(d) \ln d
\end{aligned}
$$
이다. [[mobius-function|뫼비우스 함수]]의 (1)에 의해 첫째 합은 $n = 1$이면 $1$, $n \ge 2$이면 $0$이고, 폰 망골트 함수의 (3)의 둘째 줄에 의해 $-\sum_{d \mid n} \mu(d) \ln d = \Lambda(n)$이다. 폰 망골트 함수의 (1)의 (i)에 의해 $\Lambda(1) = 0$이므로, 왼쪽은 $n = 1$이면 $\ln x$, $n \ge 2$이면 $\Lambda(n)$이다.

**(4).** $N = \lfloor x \rfloor$로 두면 $1 \le x$이므로 바닥 함수의 (1)의 (i)에 의해 $1 \le N$이다. 세 수를 차례로 $A$, $B$, $C$라 하자.

*$A = B$.* 유한 합의 (2)에 의해 $A$는 $n = 1$의 항과 $\sum_{n=2}^{N}$의 합으로 나뉜다. (3)과 지표의 (2)의 (i)에 의해 $n = 1$의 항은 $(\chi(1)/1)\ln x = \ln x$이고, $2 \le n \le N$의 항은 $(\chi(n)/n)\Lambda(n) = \chi(n)\Lambda(n)/n$이다. 같은 방법으로 $\sum_{n=1}^{N} \chi(n)\Lambda(n)/n$은 $n = 1$의 항 $\chi(1)\Lambda(1)/1 = 0$과 $\sum_{n=2}^{N} \chi(n)\Lambda(n)/n$의 합이다. 따라서 $A = \ln x + \sum_{n=2}^{N} \chi(n)\Lambda(n)/n = B$이다.

*$A = C$.* 함수 $t : \mathbb{N} \times \mathbb{N} \to \mathbb{C}$를
$$
t(a, b) = \frac{\mu(a)\chi(a)}{a} \ln \frac{x}{a} \cdot \frac{\chi(b)}{b}
$$
로 둔다($x/a$는 양수이다). $1 \le n \le N$인 정수 $n$을 잡자. (가)와 집합 합의 (6)의 (i)에 의해
$$
\begin{aligned}
&\frac{\chi(n)}{n} \sum_{d \mid n} \mu(d) \ln \frac{x}{d} \\
&\quad = \sum_{d \in \operatorname{Div}(n)} \frac{\chi(n)}{n}\, \mu(d) \ln \frac{x}{d}
\end{aligned}
$$
이다. $d \in \operatorname{Div}(n)$이면 지표의 (2)의 (iv)에 의해 $\chi(n) = \chi(d)\chi(n/d)$이고 $1/n = (1/d)\bigl(1/(n/d)\bigr)$이므로 오른쪽의 각 항은 $t(d, n/d)$이며, 쌍 위의 합의 (3)에 의해 오른쪽은 $\sum_{(d, m) \in \operatorname{Div}_2(n)} t(d, m)$이다. 이제 (2)의 증명과 같이 유한 합의 (1), 쌍 위의 합의 (1)의 (ii), 유한 합의 (4)를 차례로 쓰면
$$
\begin{aligned}
A &= \sum_{n=1}^{N} \sum_{(d, m) \in \operatorname{Div}_2(n)} t(d, m) \\
&= \sum_{d=1}^{N} \sum_{m=1}^{\lfloor x/d \rfloor} t(d, m) = C
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[법 4 의 지표와 n = 9, n = 15]
법 $4$에서 주 지표가 아닌 지표 $\chi$는 홀수 $n$에서 $n \equiv 1 \pmod 4$이면 $1$, $n \equiv 3 \pmod 4$이면 $-1$이고 짝수에서 $0$입니다. $n = 9$이면 $\chi(9) = 1$, $\Lambda(9) = \ln 3$이고, 약수 $1, 3, 9$에서 $\mu$는 $1, -1, 0$이므로 (1)의 둘째 줄은
$$
\begin{aligned}
&\chi(1)\chi(9)\ln 9 - \chi(3)\chi(3)\ln 3 \\
&\quad = 2\ln 3 - \ln 3 = \ln 3
\end{aligned}
$$
입니다. $n = 15$이면 $\Lambda(15) = 0$입니다. 약수 $1, 3, 5, 15$에서 $\mu$는 $1, -1, -1, 1$이고 $\chi(3) = -1$, $\chi(5) = 1$, $\chi(15) = -1$이므로 (1)의 둘째 줄은
$$
\begin{aligned}
&-\ln 15 - \chi(3)\chi(5)\ln 5 \\
&\quad - \chi(5)\chi(3)\ln 3 + \chi(15)\ln 1 \\
&= -\ln 15 + \ln 5 + \ln 3 = 0
\end{aligned}
$$
으로, 소인수가 둘인 $n$에서 항들이 서로 지워집니다.
:::

:::example[법 4, x = 9 에서 (2)의 두 쪽]
같은 $\chi$에서 왼쪽은 $\chi(n)\Lambda(n) \ne 0$인 $n = 3, 5, 7, 9$의 항의 합
$$
\begin{aligned}
&-\frac{\ln 3}{3} + \frac{\ln 5}{5} - \frac{\ln 7}{7} + \frac{\ln 3}{9} \\
&\quad \approx -0.20024
\end{aligned}
$$
입니다. 오른쪽에서 $\mu(d)\chi(d) \ne 0$인 $d \le 9$는 $1, 3, 5, 7$입니다. $d = 1$의 항은 $\sum_{m=1}^{9} \chi(m)\ln m/m$으로 $n = 9$의 자리에 $\ln 9/9$가 들어 있고, $d = 3$의 항은 $\frac{(-1)(-1)}{3} \cdot \bigl(-\frac{\ln 3}{3}\bigr) = -\frac{\ln 3}{9}$이며, $d = 5, 7$에서는 $\lfloor 9/d \rfloor = 1$이라 안쪽 합이 $\chi(1)\ln 1 = 0$입니다. 그래서 오른쪽은 왼쪽의 $\ln 3/9$ 대신 $\ln 9/9 - \ln 3/9 = \ln 3/9$를 가진 같은 수입니다.
:::

:::example[f(4) ≠ f(2)f(2) 인 함수]
(1)에서 $\chi$ 대신 $n \le 2$이면 $1$, $n \ge 3$이면 $0$인 함수 $f$를 넣으면 $n = 4$에서 왼쪽은 $f(4)\Lambda(4) = 0$이지만, 오른쪽은 약수 $1, 2, 4$에서
$$
\begin{aligned}
&f(1)f(4)\ln 4 - f(2)f(2)\ln 2 + 0 \\
&\quad = -\ln 2
\end{aligned}
$$
입니다. 증명에서 $\chi(n) = \chi(d)\chi(n/d)$를 쓴 단계가 이 $f$에서는 $f(4) = 0 \ne 1 = f(2)f(2)$로 깨집니다.
:::

## 역사와 맥락

Metamath 의 set.mm 은 디리클레 정리의 형식 증명에서 (2)의 식을 "디리클레 지표로 무게를 준 폰 망골트 합을 뫼비우스 함수로 나타낸 다른 식"이라는 주석과 함께 정리로 두고, $\ln x$를 같은 모양의 합으로 쓴 식과 함께 한 조건문 안에 묶은 정리도 둡니다.

## 확인 질문

:::check[$q = 1$이면 (1)은 어떤 식이 됩니까?]
$\mathfrak{X}_1 = \{\chi_0\}$이고 $\chi_0$은 모든 정수에서 $1$입니다(지표의 (4)). 그래서 (1)의 둘째 줄은 $\Lambda(n) = \sum_{d \mid n} \mu(d) \ln(n/d)$를 복소수로 옮긴 것, 곧 폰 망골트 함수의 (3)의 첫째 줄입니다.
:::

:::check[$q = 1$, $x = 2$에서 (4)의 세 수는 각각 얼마입니까?]
첫째 수는 $n = 1$의 항 $\ln 2$와 $n = 2$의 항 $\frac{1}{2}(\ln 2 - \ln 1) = \frac{\ln 2}{2}$의 합 $\frac{3}{2}\ln 2$입니다. 둘째 수는 $\ln 2 + \Lambda(2)/2 = \frac{3}{2}\ln 2$입니다. 셋째 수는 $d = 1$의 항 $\ln 2 \cdot (1 + \frac{1}{2})$와, $\ln(2/2) = 0$이라 $0$인 $d = 2$의 항의 합이므로 역시 $\frac{3}{2}\ln 2 \approx 1.0397$입니다.
:::
