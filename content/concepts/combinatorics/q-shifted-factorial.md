---
title: "q-포흐하머 기호 (a; q)ₙ 과 (a; q)∞"
title_en: The q-Pochhammer Symbol
aliases: ["q-포흐하머 기호", "q-올림 계승", "(a; q)_n", "(a; q)_∞", "q-Pochhammer symbol", "q-shifted factorial"]
kind: definition
field: combinatorics
msc: ["05A30", "33D15", "13F25"]
level: undergrad
summary: "1 − a, 1 − aq, 1 − aq², … 를 n 개 곱한 것과 끝없이 곱한 것을 (a; q)ₙ 과 (a; q)∞ 로 쓴다. 뒤의 것은 형식적 무한곱이다. 인수를 떼거나 나머지로 나누어 묶는 규칙, 가역인지의 판정, q 를 q^k 나 −q 로 바꾼 꼴을 증명한다."
requires: [function, injective-surjective-bijective, prime-number, division-theorem, mathematical-induction, ring, ring-homomorphism, field, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, formal-power-series, invertible-formal-power-series, coefficientwise-limit, summable-family-of-power-series, formal-infinite-product, rescaling-substitution-of-power-series]
sources:
  - ref: gasper-q-series-lecture-notes
    loc: "1.2 The q-binomial theorem, (1.2.3), p. 2, (1.2.7), p. 3"
    checked: original
    note: "(a; q)_n 을 이름 q-shifted factorial 과 함께 정의하는 곳이다. 무한한 꼴은 (1.2.7)이 유한한 꼴의 극한으로 정한다. 출처의 a, q 는 수이고 |q| < 1 로 놓는다. 이 항목의 q 는 부정원이고 무한곱은 형식적 무한곱이다."
  - ref: afp-partitions-and-q-series
    loc: "definition qpochhammer, Combinatorial_Q_Analogues/Q_Analogues.thy:893–903; qpochhammer_1_right, 같은 파일:940; qpochhammer_0_right, 같은 파일:949; qpochhammer_nat_add, 같은 파일:1093"
    checked: original
    note: "'q-Pochhammer symbol' 이라는 이름으로 유한한 꼴을 체 위에서 정의한다. 출처는 n 이 음의 정수인 경우로도 넓힌다. 이 항목은 0 이상인 n 만 다룬다. 1093 행은 (1)의 첫 등식이고, 940 행과 949 행은 예시 '수를 넣은 유한한 꼴'에서 $Q = 1$과 $Q = 0$을 넣은 값이다."
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "3.11.8 Another example, Proposition 3.11.33, pp. 161–163"
    checked: original
    note: "출처는 이 기호를 쓰지 않고 곱 기호로 적는다. (5)의 마지막 등식은 이 명제의 양쪽에서 나오는 등식이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
**아무 가환환에서의 유한한 꼴.** $S$가 단위원을 갖는 가환환([[ring|환]]의 뜻)이고 $x, Q \in S$라 하자. $0$ 이상인 정수 $n$에 대하여
$$
(x; Q)_n = \prod_{i=0}^{n-1} (1 - xQ^i)
$$
로 정한다. 오른쪽은 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 곱이고 $Q^0 = 1$이다. $n = 0$이면 빈 곱이므로 $(x; Q)_0 = 1$이다.

**형식적 멱급수환에서의 무한한 꼴.** $R$이 단위원을 갖는 가환환이고 $a \in R[[{q}]]$, $m \ge 1$인 정수라 하자. 형식적 멱급수환과 그 표기는 [[formal-power-series|형식적 멱급수환]]의 것이고 부정원을 $q$로 쓴다. 족 $(1 - aq^{mi})_{i \ge 0}$은 [[formal-infinite-product|곱할 수 있는 족]]이고, 그 형식적 무한곱을
$$
(a; q^m)_{\infty} = \prod_{i \ge 0} (1 - aq^{mi})
$$
로 쓴다. $(a; q^m)_n$은 위의 유한한 꼴에서 $S = R[[{q}]]$, $x = a$, $Q = q^m$인 것이다. 이 기호들을 **$q$-포흐하머 기호**($q$-Pochhammer symbol)라 한다. $(a; q^m)_{\infty}$는 $a$가 상수이거나 다항식이어도 $R[[{q}]]$에서 정한다.

다음이 성립한다. $n, l$은 $0$ 이상인 정수이고 $k, m$은 $1$ 이상인 정수이다. $x, Q \in S$이고 $a \in R[[{q}]]$이다.

1. (이어 붙이기) $(x; Q)_{n+l} = (x; Q)_n\, (xQ^n; Q)_l$이다. 특히
   $$
   \begin{aligned}
   (x; Q)_{n+1} &= (x; Q)_n (1 - xQ^n) \\
   &= (1 - x)(xQ; Q)_n
   \end{aligned}
   $$
   이다. 또 $(a; q^m)_{\infty} = (a; q^m)_n\, (aq^{mn}; q^m)_{\infty}$이고, 특히 $(a; q^m)_{\infty} = (1 - a)(aq^m; q^m)_{\infty}$이다.
2. (극한) [[coefficientwise-limit|계수별 극한]]의 뜻으로 $\lim_{n \to \infty} (a; q^m)_n = (a; q^m)_{\infty}$이고, $\lim_{l \to \infty} (aq^l; q^m)_{\infty} = 1$이다.
3. (가역인지) $a$의 상수항을 $a_0$이라 하자. $(a; q^m)_{\infty}$가 $R[[{q}]]$의 [[field|가역원]]인 것은 정확히 $1 - a_0$이 $R$의 가역원일 때이고, $n \ge 1$이면 $(a; q^m)_n$도 그렇다. 특히 $a_0 = 0$이면 모두 가역이고 상수항이 $1$이다. 따라서 $r \in R$이고 $j \ge 1$인 정수이면 $(rq^j; q^m)_n$과 $(rq^j; q^m)_{\infty}$는 가역이다.
4. (나머지로 묶기) $(x; Q)_{kn} = \prod_{r=0}^{k-1} (xQ^r; Q^k)_n$이고
   $$
   (a; q^m)_{\infty} = \prod_{r=0}^{k-1} (aq^{mr}; q^{mk})_{\infty}
   $$
   이다. $(q^m; q^m)_{\infty} = \prod_{i \ge 1} (1 - q^{mi})$이고, 특히 다음이 성립한다.
   $$
   (q; q)_{\infty} = (q; q^2)_{\infty}\, (q^2; q^2)_{\infty}
   $$
   $$
   (q; q)_{\infty} = \prod_{r=1}^{5} (q^r; q^5)_{\infty}
   $$
5. (제곱) $(x^2; Q^2)_n = (x; Q)_n\, (-x; Q)_n$이고 $(a^2; q^{2m})_{\infty} = (a; q^m)_{\infty}\, (-a; q^m)_{\infty}$이다. 특히 $(q^2; q^2)_{\infty} = (q; q)_{\infty}\, (-q; q)_{\infty}$이고
   $$
   (-q; q)_{\infty}\, (q; q^2)_{\infty} = 1
   $$
   이다.
6. ($q$ 바꾸기) $c \in R$이 $c^m = 1$을 만족하고 $P = (a; q^m)_{\infty}$, $b = a(cq^k)$이면, [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]에 대하여 $P(cq^k) = (b; q^{mk})_{\infty}$이다. 특히 $c = 1$은 언제나 쓸 수 있고, $m$이 짝수이면 $c = -1$도 쓸 수 있다. $P = (q; q)_{\infty}$이면
   $$
   P(-q) = (-q; q^2)_{\infty}\, (q^2; q^2)_{\infty}
   $$
   이다.
7. (환 준동형) $S'$이 단위원을 갖는 가환환이고 $\varphi : S \to S'$이 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이면 $\varphi((x; Q)_n) = (\varphi(x); \varphi(Q))_n$이다. $\varphi : R \to S'$이 $\varphi(1) = 1$인 환 준동형이고 $f^{\varphi}$가 [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 옮긴 멱급수이면 $P = (a; q^m)_{\infty}$에 대하여 $P^{\varphi} = (a^{\varphi}; q^m)_{\infty}$이다.
:::

:::english
**The finite form in an arbitrary commutative ring.** Let $S$ be a commutative ring with unity (in the sense of the entry on rings) and $x, Q \in S$. For an integer $n \ge 0$ put
$$
(x; Q)_n = \prod_{i=0}^{n-1} (1 - xQ^i).
$$
The right-hand side is the product of the entry on products over a finite set in a commutative ring, and $Q^0 = 1$. For $n = 0$ it is the empty product, so $(x; Q)_0 = 1$.

**The infinite form in the ring of formal power series.** Let $R$ be a commutative ring with unity, $a \in R[[{q}]]$ and $m \ge 1$ an integer. The ring of formal power series and its notation are as in the entry on formal power series, with the indeterminate written $q$. The family $(1 - aq^{mi})_{i \ge 0}$ is multipliable, and its formal infinite product is written
$$
(a; q^m)_{\infty} = \prod_{i \ge 0} (1 - aq^{mi}).
$$
The symbol $(a; q^m)_n$ is the finite form above with $S = R[[{q}]]$, $x = a$, $Q = q^m$. These symbols are called **$q$-Pochhammer symbols**. Even when $a$ is a constant or a polynomial, $(a; q^m)_{\infty}$ is defined in $R[[{q}]]$.

The following hold. Here $n, l$ are integers $\ge 0$ and $k, m$ are integers $\ge 1$. Also $x, Q \in S$ and $a \in R[[{q}]]$.

1. (Concatenation) $(x; Q)_{n+l} = (x; Q)_n\, (xQ^n; Q)_l$. In particular
   $$
   \begin{aligned}
   (x; Q)_{n+1} &= (x; Q)_n (1 - xQ^n) \\
   &= (1 - x)(xQ; Q)_n.
   \end{aligned}
   $$
   Also $(a; q^m)_{\infty} = (a; q^m)_n\, (aq^{mn}; q^m)_{\infty}$, and in particular $(a; q^m)_{\infty} = (1 - a)(aq^m; q^m)_{\infty}$.
2. (Limits) In the sense of coefficientwise limits, $\lim_{n \to \infty} (a; q^m)_n = (a; q^m)_{\infty}$ and $\lim_{l \to \infty} (aq^l; q^m)_{\infty} = 1$.
3. (Units) Let $a_0$ be the constant term of $a$. Then $(a; q^m)_{\infty}$ is a unit of $R[[{q}]]$ exactly when $1 - a_0$ is a unit of $R$, and the same holds for $(a; q^m)_n$ if $n \ge 1$. In particular, if $a_0 = 0$, all of them are units with constant term $1$. Hence $(rq^j; q^m)_n$ and $(rq^j; q^m)_{\infty}$ are units for $r \in R$ and every integer $j \ge 1$.
4. (Grouping by remainders) $(x; Q)_{kn} = \prod_{r=0}^{k-1} (xQ^r; Q^k)_n$ and
   $$
   (a; q^m)_{\infty} = \prod_{r=0}^{k-1} (aq^{mr}; q^{mk})_{\infty}.
   $$
   We have $(q^m; q^m)_{\infty} = \prod_{i \ge 1} (1 - q^{mi})$, and in particular the following hold.
   $$
   (q; q)_{\infty} = (q; q^2)_{\infty}\, (q^2; q^2)_{\infty}
   $$
   $$
   (q; q)_{\infty} = \prod_{r=1}^{5} (q^r; q^5)_{\infty}
   $$
5. (Squares) $(x^2; Q^2)_n = (x; Q)_n\, (-x; Q)_n$ and $(a^2; q^{2m})_{\infty} = (a; q^m)_{\infty}\, (-a; q^m)_{\infty}$. In particular $(q^2; q^2)_{\infty} = (q; q)_{\infty}\, (-q; q)_{\infty}$ and
   $$
   (-q; q)_{\infty}\, (q; q^2)_{\infty} = 1.
   $$
6. (Changing $q$) If $c \in R$ satisfies $c^m = 1$, and $P = (a; q^m)_{\infty}$, $b = a(cq^k)$, then $P(cq^k) = (b; q^{mk})_{\infty}$ for the substitution of $cq^k$ for $q$. In particular $c = 1$ is always allowed, and $c = -1$ is allowed if $m$ is even. If $P = (q; q)_{\infty}$, then
   $$
   P(-q) = (-q; q^2)_{\infty}\, (q^2; q^2)_{\infty}.
   $$
7. (Ring homomorphisms) If $S'$ is a commutative ring with unity and $\varphi : S \to S'$ is a ring homomorphism with $\varphi(1) = 1$, then $\varphi((x; Q)_n) = (\varphi(x); \varphi(Q))_n$. If $\varphi : R \to S'$ is a ring homomorphism with $\varphi(1) = 1$ and $f^{\varphi}$ is the transported series of the entry on coefficientwise limits, then $P^{\varphi} = (a^{\varphi}; q^m)_{\infty}$ for $P = (a; q^m)_{\infty}$.
:::

## 직관

계승 $n!$이 $1, 2, \dots, n$을 곱한 것이라면, $(q; q)_n$은 $1 - q, 1 - q^2, \dots, 1 - q^n$을 곱한 것입니다. $q$-급수의 분모에는 이런 곱이 되풀이해 나오므로 짧은 기호를 둡니다. 세미콜론 앞의 $a$는 첫 인수 $1 - a$를 정하고, 뒤의 $q^m$은 인수가 하나 넘어갈 때마다 곱해지는 것입니다. 예를 들어 $(q; q^2)_{\infty}$는 $1 - q$에서 시작해 지수가 $2$씩 늘어나므로 $(1 - q)(1 - q^3)(1 - q^5)\cdots$입니다.

부호에 주의합니다. $(-q; q)_{\infty}$의 첫 인수는 $1 - (-q) = 1 + q$이므로 이것은 $(1 + q)(1 + q^2)(1 + q^3) \cdots$입니다.

(4)는 인수의 번호를 $k$로 나눈 나머지로 나누어 곱하는 것입니다. $k = 2$이면 짝수 번째와 홀수 번째로 나눕니다. (5)는 $(1 - y)(1 + y) = 1 - y^2$을 인수마다 쓴 것입니다. 두 규칙을 $(q; q)_{\infty}$에 함께 쓰면 $(-q; q)_{\infty}$와 $(q; q^2)_{\infty}$가 서로 역원이라는, 처음 보면 뜻밖인 등식이 나옵니다.

## 증명

:::idea
유한한 꼴은 인수를 나누어 곱하는 것이고, 무한한 꼴은 형식적 무한곱의 묶기와 항별 곱에서 나온다.
:::

:::hint
(4)에서 $0$ 이상인 정수 $i$는 $i = kj + r$($j \ge 0$, $0 \le r < k$)로 꼭 한 가지로 쓰인다.
:::

:::proof
"무한곱의 (n)"은 [[formal-infinite-product|형식적 무한곱]]의 (n), "유한 곱의 (n)"은 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (n)이다.

**정해짐.** 족 $(q^{mi})_{i \ge 0}$은 $m \ge 1$이므로 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (2)의 (ii)에 의해 합산 가능하고, 같은 항목의 (5)의 (ii)에 의해 $(-aq^{mi})_{i \ge 0}$도 합산 가능하다. 따라서 $(1 - aq^{mi})_{i \ge 0}$은 곱할 수 있다.

**1의 증명.** $\{0, \dots, n + l - 1\}$을 $n$보다 작은 $i$와 $i = n + j$($0 \le j < l$)로 나누면, 유한 곱의 (6)과 (3)에 의해 둘째 조각 위의 곱은 $\prod_{j=0}^{l-1} (1 - xQ^n Q^j) = (xQ^n; Q)_l$이다. $l = 1$로 두면 첫째 등호를, $n = 1$로 두고 $l$을 $n$으로 바꾸면 둘째 등호를 얻는다. 무한한 꼴은 무한곱의 (4)에서 $A = \{0, \dots, n - 1\}$로 두고 (3)의 (i)로 첨자를 $i = n + j$로 바꾼 것이다.

**2의 증명.** 첫 등식은 무한곱의 (2)이다. $l \ge 1$이면 $aq^{l + mi}$의 계수는 $l - 1$차까지 모두 $0$이므로, 빈 집합이 $l - 1$차까지 통하고 $(aq^l; q^m)_{\infty}$와 $1$의 계수가 $l - 1$차까지 같다. 계수별 극한의 정의에 의해 둘째 등식이 성립한다.

**3의 증명.** $i \ge 1$이면 $1 - aq^{mi}$의 상수항은 $1$이다. 따라서 $(aq^m; q^m)_{\infty}$의 상수항은 $1$이고(무한곱의 (6)), (1)에 의해 $(a; q^m)_{\infty} = (1 - a)(aq^m; q^m)_{\infty}$의 상수항은 $1 - a_0$이다. $n \ge 1$이면 $(a; q^m)_n$의 상수항도 같은 까닭으로 $1 - a_0$이다. [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (1)에 의해 형식적 멱급수가 가역인 것은 정확히 상수항이 가역일 때이다. $rq^j$의 상수항은 $0$이다.

**4의 증명.** [[division-theorem|나눗셈 정리]]에 의해 $(r, j)$에 $kj + r$을 대응시키는 함수는 $\{0, \dots, k - 1\} \times \mathbb{Z}_{\ge 0}$에서 $\mathbb{Z}_{\ge 0}$으로의 전단사이고, $\{0, \dots, k - 1\} \times \{0, \dots, n - 1\}$에서 $\{0, \dots, kn - 1\}$로의 전단사를 준다. $1 - xQ^{kj + r} = 1 - (xQ^r)(Q^k)^j$이므로, 첫째 등식은 유한 곱의 (3)과 (7)에서, 둘째 등식은 무한곱의 (3)의 (i)과 (4)에서 나온다. $(q^m; q^m)_{\infty} = \prod_{i \ge 0} (1 - q^{m(i+1)})$의 첨자를 바꾸면 다음 등식을 얻는다. 마지막 두 등식은 $a = q$, $m = 1$이고 $k = 2$, $k = 5$인 경우이다.

**5의 증명.** $(1 - xQ^i)(1 + xQ^i) = 1 - x^2 (Q^2)^i$이므로 유한 곱의 (4)의 (i)과 무한곱의 (5)에서 나온다. $a = q$, $m = 1$이면 $(q^2; q^2)_{\infty} = (q; q)_{\infty} (-q; q)_{\infty}$이다. 여기에 (4)의 $(q; q)_{\infty} = (q; q^2)_{\infty} (q^2; q^2)_{\infty}$를 넣으면
$$
\begin{aligned}
&(q^2; q^2)_{\infty} \\
&\quad = (q; q^2)_{\infty}\, (q^2; q^2)_{\infty}\, (-q; q)_{\infty}
\end{aligned}
$$
이고, (3)에 의해 가역인 $(q^2; q^2)_{\infty}$를 양쪽에서 지우면 마지막 등식을 얻는다.

**6의 증명.** [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (1)에 의해 $1 - aq^{mi}$는 $1 - b\, (cq^k)^{mi} = 1 - b\, (c^m)^i q^{mki} = 1 - bq^{mki}$로 가고, 같은 항목의 (2)의 (iii)에 의해 무한곱은 인수마다 대입한 것의 무한곱으로 간다. $P = (q; q)_{\infty} = (q; q^2)_{\infty} (q^2; q^2)_{\infty}$에서는 두 인수에 $m = 2$, $c = -1$, $k = 1$로 쓴다. $q$는 $-q$로, $q^2$은 $q^2$으로 간다.

**7의 증명.** 첫 문장은 유한 곱의 (5)의 (i)이다. 둘째 문장은 무한곱의 (8)과, $f$에 $f^{\varphi}$를 대응시키는 함수가 $q$를 $q$로 보내는 환 준동형이라는 것([[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 (8)의 (ii))에서 나온다.
:::

## 예시와 반례

:::example[작은 $n$에서의 값]
$(q; q)_1 = 1 - q$, $(q; q)_2 = (1 - q)(1 - q^2) = 1 - q - q^2 + q^3$, $(q; q)_3 = 1 - q - q^2 + q^4 + q^5 - q^6$입니다. $(-q; q)_2 = (1 + q)(1 + q^2) = 1 + q + q^2 + q^3$이고, (5)의 등식대로 $(q; q)_2 (-q; q)_2 = (1 - q^2)(1 - q^4) = (q^2; q^2)_2$입니다.
:::

:::example[수를 넣은 유한한 꼴]
$S = \mathbb{Q}$에서 $x = 2$, $Q = 2$이면 $(2; 2)_n = (1 - 2)(1 - 4) \cdots (1 - 2^n)$이고 $(2; 2)_3 = (-1)(-3)(-7) = -21$입니다. $Q = 1$이면 $(x; 1)_n = (1 - x)^n$이고, $Q = 0$이면 $Q^0 = 1$이므로 $n \ge 1$에서 $(x; 0)_n = 1 - x$입니다. 무한한 꼴은 이렇게 수를 넣은 $Q$에는 정하지 않았습니다.
:::

:::example[$0$이 되는 경우]
$(1; q)_{\infty}$는 첫 인수가 $1 - 1 = 0$이므로 $0$이고, $n \ge 1$이면 $(1; q)_n = 0$입니다. $R[[{q}]]$에 $q^{-1}$은 없지만, $q^{-1}$이 있는 환에서 유한한 꼴을 쓰면 $n \ge 3$일 때 $(q^{-2}; q)_n = 0$입니다. $i = 2$인 인수가 $1 - 1$이기 때문입니다.
:::

:::counterexample[가역이 아니지만 $0$도 아닌 곱]
$R = \mathbb{Z}$, $a = 3$이라 합시다. $(3; q)_{\infty} = (1 - 3)(1 - 3q)(1 - 3q^2) \cdots$의 상수항은 $-2$이므로 이 급수는 $0$이 아닙니다. 그러나 $-2$는 $\mathbb{Z}$의 가역원이 아니므로 (3)에 의해 $\mathbb{Z}[[{q}]]$에서 가역이 아닙니다. $R = \mathbb{Q}$로 바꾸면 가역입니다.
:::

:::counterexample[$m$이 홀수일 때의 $-q$ 넣기]
$P = (q; q)_{\infty}$에 (6)의 $c = -1$, $m = 1$을 그대로 쓰면 $(-q; q)_{\infty} = 1 + q + q^2 + \cdots$이 나오지만, 실제로 $P(-q)$는 $(1 + q)(1 - q^2)(1 + q^3) \cdots = 1 + q - q^2 + \cdots$입니다. $c^m = -1$이어서 가정이 성립하지 않습니다. $m = 1$일 때에는 먼저 $(q; q^2)_{\infty} (q^2; q^2)_{\infty}$로 나눈 뒤에 넣어야 합니다.
:::

## 확인 질문

:::check[$(q^2; q)_{\infty}$를 $(q; q)_{\infty}$로 나타내면?]
$(q^2; q)_{\infty} = (1 - q)^{-1} (q; q)_{\infty}$입니다. (1)의 $(a; q^m)_{\infty} = (1 - a)(aq^m; q^m)_{\infty}$에서 $a = q$, $m = 1$로 두고, 가역인 $1 - q$로 나눕니다.
:::

:::check[$(q; q^2)_{\infty}$의 $q$에 $q^3$을 넣으면?]
$(q^3; q^6)_{\infty} = (1 - q^3)(1 - q^9)(1 - q^{15}) \cdots$입니다. (6)에서 $a = q$, $m = 2$, $c = 1$, $k = 3$이므로 $b = q^3$, 밑은 $q^6$입니다. 지수가 $3$의 배수이면서 홀수인 것들의 곱이 됩니다.
:::
