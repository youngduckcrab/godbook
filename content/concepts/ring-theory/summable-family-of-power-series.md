---
title: 합산 가능한 멱급수의 족
title_en: Summable Families of Formal Power Series
aliases: [합산 가능한 족, 형식적 무한합, 형식적 멱급수의 무한합, summable family, summable family of power series, infinite sum of formal power series]
kind: definition
field: ring-theory
msc: ["13F25", "05A15"]
level: undergrad
summary: "아무 집합으로 번호를 붙인 형식적 멱급수의 족에서 차수마다 계수가 0 이 아닌 것이 유한 개뿐이면 합산 가능하다고 하고 합을 계수마다 정의한다. 첨자 바꾸기, 묶기, 이중합의 순서 바꾸기, 곱의 전개, 부분합의 극한, 항별 극한을 증명한다."
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, disjoint-union-count, mathematical-induction, prime-number, well-ordering-principle, recursion-theorem, ring, ring-examples, group-homomorphism, ring-homomorphism, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, formal-power-series, invertible-formal-power-series, coefficientwise-limit]
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "3.2 The definition of formal power series, Definition 3.2.8, p. 40, Definition 3.2.9, p. 42, Example 3.2.11, pp. 42–43, Proposition 3.2.12, p. 43, Proposition 3.2.13, pp. 44–45, Corollary 3.2.18, pp. 47–48, Proposition 3.2.20, pp. 48–49; 3.11 Infinite products, Proposition 3.11.27, p. 155; 4.1.6 Partition number vs. sums of divisors, p. 222; 3.13 Limits of FPSs, Remark 3.13.10, p. 187, Theorem 3.13.14, p. 188, Theorem 3.13.17, p. 189; Exercise A.2.13.4 (a), p. 540"
    checked: original
    note: "정의는 출처 Definition 3.2.9 의 'summable (or entrywise essentially finite)'과 같다. (2)의 (iii)은 Corollary 3.2.18, (3)의 부분족은 Proposition 3.2.12, (4)와 (5)의 (i)은 'Sums of summable families of FPSs satisfy the usual rules for sums' 라고 진술한 Proposition 3.2.13(이중합의 순서 바꾸기도 그 안에 있다), (5)의 (ii)는 Proposition 3.2.20, (iii)은 유한 개의 합의 곱을 펴는 Proposition 3.11.27 에서 인수가 둘인 경우, (6)은 Theorem 3.13.14 에 해당한다. 거꾸로 부분합의 극한이 있으면 합산 가능하다는 것이 Theorem 3.13.17 이다. 출처 Remark 3.13.10 은 무한합에서 항별 극한이 추가 조건 없이는 성립하지 않는다고 적고, 이 항목의 반례 '항마다 0 으로 가지만 합은 1 인 이중 열'은 그 예와 같다. (7)은 그 자리에 조건을 붙인 진술이다. 반례 '묶은 뒤에만 합산 가능한 족'은 출처 41–42쪽의 표에서 이웃한 1 과 −1 을 묶는 것과 같은 발상이다. 예시 '1 이 점점 늦게 시작하는 급수들의 합'은 Example 3.2.11 과 같은 예이다. 둘째 확인 질문의 합은 Exercise A.2.13.4 (a)의 등식에서 a_i 가 q 의 거듭제곱인 경우이다. 예시 '이중합의 순서를 바꾸어 세는 약수의 개수'에서 쌍 (a, b)를 곱 ab 로 모으는 일은 222쪽이 약수의 합을 얻을 때 하는 것과 같은 방법이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 가환환([[ring|환]]의 뜻)이라 하자. 형식적 멱급수환 $R[[{q}]]$, 계수 $\operatorname{coef}_n$, "계수가 $N$차까지 같다", 계수별 극한 $\lim_{k \to \infty}$, 옮긴 멱급수 $f^{\varphi}$는 [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 것이고, $\mathbb{Z}_{\ge 0}$은 [[formal-power-series|형식적 멱급수환]]의 것이다. 유한집합 $E$ 위의 합 $\sum_{i \in E}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이며, 공집합 위의 합은 $0$이다. $I$가 집합일 때 함수 $I \to R[[{q}]]$를 $I$로 번호를 붙인 **족**이라 하고, $i$에서의 값을 $f_i$로 써서 $(f_i)_{i \in I}$로 적는다. $I$는 공집합이어도, 유한하지 않아도 된다.

**합산 가능한 족과 그 합.** $(f_i)_{i \in I}$가 $R[[{q}]]$의 원소의 족이라 하자. $0$ 이상인 모든 정수 $n$에서 집합
$$
I_n = \{i \in I : \operatorname{coef}_n(f_i) \ne 0\}
$$
이 [[finite-set|유한집합]]일 때, 그리고 그때에만 이 족이 **합산 가능하다**(summable)고 한다. 합산 가능한 족의 **합**은 $0$ 이상인 모든 정수 $n$에서 $n$차 계수가
$$
\operatorname{coef}_n\Bigl( \sum_{i \in I} f_i \Bigr) = \sum_{i \in I_n} \operatorname{coef}_n(f_i)
$$
인 형식적 멱급수이고, $\sum_{i \in I} f_i$로 쓴다. 정수 $m$에 대하여 $I = \{i \in \mathbb{Z} : i \ge m\}$이면 $\sum_{i \ge m} f_i$로도 쓴다. 이 합은 실수나 복소수의 급수의 합이 아니며, 합의 순서를 정하지 않는다.

다음이 성립한다. $(f_i)_{i \in I}$, $(g_i)_{i \in I}$는 $R[[{q}]]$의 원소의 합산 가능한 족이고 $h \in R[[{q}]]$이다.

1. (유한집합에서 계산하기) $n \ge 0$인 정수이고 $E$가 $I_n \subseteq E \subseteq I$인 유한집합이면 $\operatorname{coef}_n\bigl(\sum_{i \in I} f_i\bigr) = \sum_{i \in E} \operatorname{coef}_n(f_i)$이다. $I$가 유한집합이면 $R[[{q}]]$의 원소의 모든 족 $(f_i)_{i \in I}$가 합산 가능하고, 그 합은 덧셈군 $R[[{q}]]$에서의 유한집합 위의 합과 같다.
2. (합산 가능의 판정)
   - (i) $R[[{q}]]$의 원소의 족 $(u_i)_{i \in I}$가 합산 가능한 것은 정확히, $0$ 이상인 모든 정수 $N$에 대하여 $I$의 유한 부분집합 $E$가 있어 $i \in I - E$인 모든 $i$와 $0 \le n \le N$인 모든 정수 $n$에서 $\operatorname{coef}_n(u_i) = 0$일 때이다. 이때 이런 $E$에 대하여 $\sum_{i \in I} u_i$와 $\sum_{i \in E} u_i$의 계수는 $N$차까지 같다.
   - (ii) (무게로 나눈 합) $w : I \to \mathbb{Z}_{\ge 0}$이 함수이고 $0$ 이상인 모든 정수 $n$에서 $\{i \in I : w(i) = n\}$이 유한집합이라 하자. $i \in I$마다 $c_i \in R$가 정해져 있으면 족 $(c_i q^{w(i)})_{i \in I}$는 합산 가능하고
     $$
     \begin{aligned}
     &\operatorname{coef}_n\Bigl( \sum_{i \in I} c_i q^{w(i)} \Bigr) \\
     &\quad = \sum_{\substack{i \in I \\ w(i) = n}} c_i
     \end{aligned}
     $$
     이다. 특히 모든 $c_i$가 $1$이면 이 계수는 $w(i) = n$인 $i$의 개수의 $1$의 정수배이다.
   - (iii) (이름과의 일치) $0$ 이상인 정수 $n$마다 $a_n \in R$가 정해져 있으면 족 $(a_n q^n)_{n \ge 0}$은 합산 가능하고, 그 합은 [[formal-power-series|형식적 멱급수환]]의 (5)에서 $\sum_{n \ge 0} a_n q^n$으로 이름 붙인 형식적 멱급수와 같다.
3. (첨자 바꾸기와 부분족)
   - (i) $\theta : I' \to I$가 [[injective-surjective-bijective|전단사]]이면 $(f_{\theta(j)})_{j \in I'}$는 합산 가능하고 합은 $\sum_{i \in I} f_i$이다.
   - (ii) $A \subseteq I$이면 $(f_i)_{i \in A}$는 합산 가능하다. $i \in I - A$인 모든 $i$에서 $f_i = 0$이면 두 합은 같다.
4. (묶기) $J$가 집합이고 $p : I \to J$가 함수라 하자. $j \in J$마다 $A_j = \{i \in I : p(i) = j\}$로 두면 $(f_i)_{i \in A_j}$는 합산 가능하고, 그 합들의 족 $\bigl(\sum_{i \in A_j} f_i\bigr)_{j \in J}$도 합산 가능하며
   $$
   \sum_{j \in J} \sum_{i \in A_j} f_i = \sum_{i \in I} f_i
   $$
   이다. 특히 $A \subseteq I$이면 $\sum_{i \in I} f_i = \sum_{i \in A} f_i + \sum_{i \in I - A} f_i$이다. 또 $I = A \times B$이고 $f_{(a, b)}$를 $f_{a,b}$로 쓰면
   $$
   \begin{aligned}
   \sum_{(a, b) \in A \times B} f_{a,b} &= \sum_{a \in A} \sum_{b \in B} f_{a,b} \\
   &= \sum_{b \in B} \sum_{a \in A} f_{a,b}
   \end{aligned}
   $$
   이고, 여기에 나오는 족은 모두 합산 가능하다.
5. (합과 곱)
   - (i) $(f_i + g_i)_{i \in I}$와 $(f_i - g_i)_{i \in I}$는 합산 가능하고, 그 합은 각각 $\sum_{i \in I} f_i + \sum_{i \in I} g_i$와 $\sum_{i \in I} f_i - \sum_{i \in I} g_i$이다.
   - (ii) $(h f_i)_{i \in I}$는 합산 가능하고 합은 $h \sum_{i \in I} f_i$이다. 더 일반적으로 $i \in I$마다 $h_i \in R[[{q}]]$가 정해져 있으면 $(h_i f_i)_{i \in I}$는 합산 가능하다.
   - (iii) $(e_j)_{j \in J}$도 $R[[{q}]]$의 원소의 합산 가능한 족이면 $(f_i e_j)_{(i, j) \in I \times J}$는 합산 가능하고
     $$
     \begin{aligned}
     &\sum_{(i, j) \in I \times J} f_i e_j \\
     &\quad = \Bigl( \sum_{i \in I} f_i \Bigr) \Bigl( \sum_{j \in J} e_j \Bigr)
     \end{aligned}
     $$
     이다.
6. (부분합의 극한) $0$ 이상인 정수 $k$마다 $I$의 유한 부분집합 $E_k$가 정해져 있고, 모든 $k$에서 $E_k \subseteq E_{k+1}$이며, $I$의 모든 원소가 어떤 $E_k$에 속한다고 하자. 그러면
   $$
   \lim_{k \to \infty} \sum_{i \in E_k} f_i = \sum_{i \in I} f_i
   $$
   이다. 특히 $I = \mathbb{Z}_{\ge 0}$이면 $\sum_{i \ge 0} f_i$는 $\sum_{i=0}^{k} f_i$의 계수별 극한이고, $I = \mathbb{Z}$이면 $\sum_{i \in \mathbb{Z}} f_i$는 $\sum_{i=-k}^{k} f_i$의 계수별 극한이다.
7. (항별 극한) $m$이 정수이고, $m$ 이상인 정수 $k$와 $i \in I$마다 $f_{k,i} \in R[[{q}]]$가, $i \in I$마다 $u_i \in R[[{q}]]$가 정해져 있다고 하자. 다음 두 조건을 가정한다.
   - (가) 모든 $i \in I$에서 $\lim_{k \to \infty} f_{k,i} = u_i$이다.
   - (나) $0$ 이상인 모든 정수 $N$에 대하여 $I$의 유한 부분집합 $E$가 있어, $i \in I - E$인 모든 $i$와 $m$ 이상인 모든 정수 $k$, $0 \le n \le N$인 모든 정수 $n$에서 $\operatorname{coef}_n(f_{k,i}) = 0$이다.

   그러면 $k$마다 $(f_{k,i})_{i \in I}$는 합산 가능하고 $(u_i)_{i \in I}$도 합산 가능하며
   $$
   \lim_{k \to \infty} \sum_{i \in I} f_{k,i} = \sum_{i \in I} u_i
   $$
   이다.
8. (계수 옮기기) $S$가 단위원을 갖는 가환환이고 $\varphi : (R, +) \to (S, +)$가 [[group-homomorphism|군 준동형]]이면 $S[[{q}]]$의 족 $(f_i^{\varphi})_{i \in I}$는 합산 가능하고 $\bigl(\sum_{i \in I} f_i\bigr)^{\varphi} = \sum_{i \in I} f_i^{\varphi}$이다.
:::

:::english
Let $R$ be a commutative ring with unity (in the sense of the entry on rings). The ring $R[[{q}]]$, the coefficients $\operatorname{coef}_n$, the phrase "the coefficients agree up to degree $N$", coefficientwise limits $\lim_{k \to \infty}$ and transported series $f^{\varphi}$ are as in the entry on coefficientwise limits, and $\mathbb{Z}_{\ge 0}$ is as in the entry on formal power series. The sum $\sum_{i \in E}$ over a finite set $E$ is that of the entry on sums over a finite set in an abelian group, and the sum over the empty set is $0$. For a set $I$, a function $I \to R[[{q}]]$ is called a **family** indexed by $I$; its value at $i$ is written $f_i$ and the family is written $(f_i)_{i \in I}$. The set $I$ may be empty and need not be finite.

**Summable families and their sums.** Let $(f_i)_{i \in I}$ be a family of elements of $R[[{q}]]$. The family is called **summable** exactly when for every integer $n \ge 0$ the set
$$
I_n = \{i \in I : \operatorname{coef}_n(f_i) \ne 0\}
$$
is finite. The **sum** of a summable family is the formal power series whose coefficient of degree $n$ is, for every integer $n \ge 0$,
$$
\operatorname{coef}_n\Bigl( \sum_{i \in I} f_i \Bigr) = \sum_{i \in I_n} \operatorname{coef}_n(f_i),
$$
and it is written $\sum_{i \in I} f_i$. For an integer $m$ and $I = \{i \in \mathbb{Z} : i \ge m\}$ we also write $\sum_{i \ge m} f_i$. This is not the sum of a series of real or complex numbers, and no order of summation is fixed.

The following hold. $(f_i)_{i \in I}$ and $(g_i)_{i \in I}$ are summable families of elements of $R[[{q}]]$ and $h \in R[[{q}]]$.

1. (Computing on finite sets) If $n \ge 0$ is an integer and $E$ is a finite set with $I_n \subseteq E \subseteq I$, then $\operatorname{coef}_n\bigl(\sum_{i \in I} f_i\bigr) = \sum_{i \in E} \operatorname{coef}_n(f_i)$. If $I$ is finite, every family $(f_i)_{i \in I}$ of elements of $R[[{q}]]$ is summable, and its sum equals the sum over the finite set $I$ in the additive group $R[[{q}]]$.
2. (Criteria for summability)
   - (i) A family $(u_i)_{i \in I}$ of elements of $R[[{q}]]$ is summable exactly when for every integer $N \ge 0$ there is a finite subset $E$ of $I$ with $\operatorname{coef}_n(u_i) = 0$ for all $i \in I - E$ and all integers $n$ with $0 \le n \le N$. In that case, for such $E$, the coefficients of $\sum_{i \in I} u_i$ and $\sum_{i \in E} u_i$ agree up to degree $N$.
   - (ii) (Sums graded by a weight) Let $w : I \to \mathbb{Z}_{\ge 0}$ be a function such that $\{i \in I : w(i) = n\}$ is finite for every integer $n \ge 0$. If $c_i \in R$ is given for each $i \in I$, the family $(c_i q^{w(i)})_{i \in I}$ is summable and
     $$
     \begin{aligned}
     &\operatorname{coef}_n\Bigl( \sum_{i \in I} c_i q^{w(i)} \Bigr) \\
     &\quad = \sum_{\substack{i \in I \\ w(i) = n}} c_i.
     \end{aligned}
     $$
     In particular, if every $c_i$ is $1$, this coefficient is the multiple of $1$ by the number of $i$ with $w(i) = n$.
   - (iii) (Agreement with the name) If $a_n \in R$ is given for every integer $n \ge 0$, the family $(a_n q^n)_{n \ge 0}$ is summable, and its sum is the formal power series named $\sum_{n \ge 0} a_n q^n$ in (5) of the entry on formal power series.
3. (Reindexing and subfamilies)
   - (i) If $\theta : I' \to I$ is a bijection, then $(f_{\theta(j)})_{j \in I'}$ is summable with sum $\sum_{i \in I} f_i$.
   - (ii) If $A \subseteq I$, then $(f_i)_{i \in A}$ is summable. If $f_i = 0$ for all $i \in I - A$, the two sums are equal.
4. (Grouping) Let $J$ be a set and $p : I \to J$ a function. For $j \in J$ put $A_j = \{i \in I : p(i) = j\}$. Then $(f_i)_{i \in A_j}$ is summable, the family $\bigl(\sum_{i \in A_j} f_i\bigr)_{j \in J}$ of their sums is also summable, and
   $$
   \sum_{j \in J} \sum_{i \in A_j} f_i = \sum_{i \in I} f_i.
   $$
   In particular, if $A \subseteq I$, then $\sum_{i \in I} f_i = \sum_{i \in A} f_i + \sum_{i \in I - A} f_i$. Also, if $I = A \times B$ and $f_{(a, b)}$ is written $f_{a,b}$, then
   $$
   \begin{aligned}
   \sum_{(a, b) \in A \times B} f_{a,b} &= \sum_{a \in A} \sum_{b \in B} f_{a,b} \\
   &= \sum_{b \in B} \sum_{a \in A} f_{a,b},
   \end{aligned}
   $$
   and all families occurring here are summable.
5. (Sums and products)
   - (i) $(f_i + g_i)_{i \in I}$ and $(f_i - g_i)_{i \in I}$ are summable, with sums $\sum_{i \in I} f_i + \sum_{i \in I} g_i$ and $\sum_{i \in I} f_i - \sum_{i \in I} g_i$ respectively.
   - (ii) $(h f_i)_{i \in I}$ is summable with sum $h \sum_{i \in I} f_i$. More generally, if $h_i \in R[[{q}]]$ is given for each $i \in I$, then $(h_i f_i)_{i \in I}$ is summable.
   - (iii) If $(e_j)_{j \in J}$ is also a summable family of elements of $R[[{q}]]$, then $(f_i e_j)_{(i, j) \in I \times J}$ is summable and
     $$
     \begin{aligned}
     &\sum_{(i, j) \in I \times J} f_i e_j \\
     &\quad = \Bigl( \sum_{i \in I} f_i \Bigr) \Bigl( \sum_{j \in J} e_j \Bigr).
     \end{aligned}
     $$
6. (Limits of partial sums) Suppose that for every integer $k \ge 0$ a finite subset $E_k$ of $I$ is given, that $E_k \subseteq E_{k+1}$ for all $k$, and that every element of $I$ lies in some $E_k$. Then
   $$
   \lim_{k \to \infty} \sum_{i \in E_k} f_i = \sum_{i \in I} f_i.
   $$
   In particular, if $I = \mathbb{Z}_{\ge 0}$, then $\sum_{i \ge 0} f_i$ is the coefficientwise limit of $\sum_{i=0}^{k} f_i$, and if $I = \mathbb{Z}$, then $\sum_{i \in \mathbb{Z}} f_i$ is the coefficientwise limit of $\sum_{i=-k}^{k} f_i$.
7. (Termwise limits) Let $m$ be an integer, let $f_{k,i} \in R[[{q}]]$ be given for every integer $k \ge m$ and $i \in I$, and let $u_i \in R[[{q}]]$ be given for each $i \in I$. Assume the following two conditions.
   - (a) $\lim_{k \to \infty} f_{k,i} = u_i$ for all $i \in I$.
   - (b) For every integer $N \ge 0$ there is a finite subset $E$ of $I$ with $\operatorname{coef}_n(f_{k,i}) = 0$ for all $i \in I - E$, all integers $k \ge m$ and all integers $n$ with $0 \le n \le N$.

   Then $(f_{k,i})_{i \in I}$ is summable for each $k$, $(u_i)_{i \in I}$ is summable, and
   $$
   \lim_{k \to \infty} \sum_{i \in I} f_{k,i} = \sum_{i \in I} u_i.
   $$
8. (Transporting coefficients) If $S$ is a commutative ring with unity and $\varphi : (R, +) \to (S, +)$ is a group homomorphism, then the family $(f_i^{\varphi})_{i \in I}$ in $S[[{q}]]$ is summable and $\bigl(\sum_{i \in I} f_i\bigr)^{\varphi} = \sum_{i \in I} f_i^{\varphi}$.
:::

## 직관

형식적 멱급수를 무한히 많이 더하려면 차수마다 계수를 더해야 하는데, 환에서는 유한 개의 원소만 더할 수 있습니다. 그래서 "차수마다 실제로 더할 것이 유한 개뿐"인 족만 더하기로 합니다. $q, q^2, q^3, \dots$처럼 뒤로 갈수록 시작하는 차수가 높아지는 족이 대표적입니다. $1, 1, 1, \dots$은 상수항에서 더할 것이 끝없이 나오므로 더할 수 없습니다.

이 조건 덕분에 계수 하나를 볼 때에는 모든 것이 유한 합입니다. 유한 합은 순서를 바꾸거나 묶거나 곱을 전개해도 되므로, (3)–(5)의 계산 규칙이 그대로 따라 나옵니다. 해석학에서는 급수의 순서를 바꾸려면 절대수렴을 확인해야 하지만, 여기서는 합산 가능하다는 것을 전체 족에서 한 번 확인하면 됩니다.

조심할 곳은 묶기의 방향입니다. (4)는 전체가 합산 가능할 때 조각으로 나누어 더해도 된다는 말입니다. 거꾸로 조각마다 더해서 얻은 합들이 합산 가능하다고 해서 전체가 합산 가능하지는 않습니다. 조각 안에서 $1$과 $-1$이 지워져 버리면, 지워진 것이 끝없이 많았다는 사실이 보이지 않기 때문입니다.

(2)의 (ii)는 세는 문제를 멱급수로 옮기는 통로입니다. 세고 싶은 대상 하나하나를 $q$의 거듭제곱 하나로 바꾸고 모두 더하면, $n$차 계수가 무게가 $n$인 대상의 개수가 됩니다.

## 증명

:::idea
$N$을 고정하고, $N$차까지의 계수에 끼어드는 첨자를 모두 품는 유한집합 $E$를 잡는다. $N$차까지에서는 $I$ 위의 합이 $E$ 위의 유한 합과 같으므로, 각 진술은 유한 합의 같은 진술이 된다.
:::

:::hint
먼저 (2)의 (i)을 보인다. $I_0, \dots, I_N$은 유한 개의 유한집합이므로 합집합도 유한집합이다.
:::

:::hint
(4)에서 $j$번째 조각의 합이 $N$차까지에서 $0$이 아니려면 $j \in p(E)$이어야 한다.
:::

:::proof
"유한 합의 (n)"은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (n), "멱급수환의 (n)"은 [[formal-power-series|형식적 멱급수환]]의 (n), "극한의 (n)"은 [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 (n)이다. 유한집합의 부분집합이 유한집합이라는 것은 [[subset-of-finite-set|유한집합의 부분집합]]의 1, 두 유한집합의 합집합이 유한집합이라는 것은 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)이다. 합의 정의에서 계수가 정해지는 것은 $n$에 오른쪽 값을 대응시키는 함수([[recursion-theorem|재귀 정리]]의 (1))이기 때문이다.

**1의 증명.** $E - I_n$의 원소에서 $\operatorname{coef}_n(f_i) = 0$이므로 유한 합의 (7)의 (iii)에 의해 $\sum_{i \in E} \operatorname{coef}_n(f_i) = \sum_{i \in I_n} \operatorname{coef}_n(f_i)$이다. $I$가 유한집합이면 $I_n$은 유한집합이고, $E = I$로 두면 합의 $n$차 계수는 $\sum_{i \in I} \operatorname{coef}_n(f_i)$이다. $\operatorname{coef}_n$이 덧셈군의 준동형이므로(멱급수환의 (2)) 유한 합의 (5)의 (i)에 의해 이것은 유한집합 위의 합의 $n$차 계수이다.

**2의 증명.** (i) 족이 합산 가능하면 $E = I_0 \cup I_1 \cup \cdots \cup I_N$으로 둔다. 두 유한집합의 합집합이 유한집합이라는 것을 되풀이하면($N$에 대한 귀납법, [[mathematical-induction|수학적 귀납법]]) $E$는 유한집합이고, $i \notin E$이면 $n \le N$에서 $\operatorname{coef}_n(u_i) = 0$이다. 거꾸로 조건이 성립하면 $n \ge 0$에 대하여 $N = n$일 때의 $E$가 $I_n \subseteq E$를 만족하므로 $I_n$은 유한집합이다. 마지막 문장: $n \le N$이면 $I_n \subseteq E$이므로 (1)에 의해 $\sum_{i \in I} u_i$의 $n$차 계수는 $\sum_{i \in E} \operatorname{coef}_n(u_i)$이고, 이것은 $\sum_{i \in E} u_i$의 $n$차 계수이다.

(ii) 멱급수환의 (4)에 의해 $c_i q^{w(i)}$의 $n$차 계수는 $w(i) = n$이면 $c_i$이고 아니면 $0$이다. 따라서 $I_n \subseteq \{i \in I : w(i) = n\}$이고 오른쪽은 유한집합이다. (1)을 $E = \{i \in I : w(i) = n\}$에 쓰면 등식을 얻는다. 모든 $c_i$가 $1$인 경우는 유한 합의 (4)의 (iii)이다.

(iii) (ii)를 $I = \mathbb{Z}_{\ge 0}$, $w(n) = n$에 쓰면 합의 $n$차 계수가 $a_n$이다.

**3의 증명.** (i) $\{j \in I' : \operatorname{coef}_n(f_{\theta(j)}) \ne 0\}$은 $\theta$의 [[injective-surjective-bijective|역함수]]에 의한 $I_n$의 상이므로 유한집합이고([[image-of-finite-set|유한집합의 상]]의 1), $\theta$는 이 집합에서 $I_n$으로의 전단사를 준다. 유한 합의 (3)에 의해 계수의 합이 같다. (ii) $\{i \in A : \operatorname{coef}_n(f_i) \ne 0\} = I_n \cap A$는 유한집합이다. $I - A$에서 $f_i = 0$이면 $I_n \cap A = I_n$이므로 합의 $n$차 계수가 같다.

**4의 증명.** $N \ge 0$이라 하고 (2)의 (i)의 $E$를 잡는다. $A_j \subseteq I$이므로 (3)의 (ii)에 의해 $(f_i)_{i \in A_j}$는 합산 가능하다. 그 합을 $s_j$라 하자. $i \in A_j - E$이고 $n \le N$이면 $\operatorname{coef}_n(f_i) = 0$이므로 (1)에 의해 $n \le N$에서
$$
\operatorname{coef}_n(s_j) = \sum_{i \in A_j \cap E} \operatorname{coef}_n(f_i)
$$
이다. $p(E)$는 유한집합이고, $j \notin p(E)$이면 $A_j \cap E = \emptyset$이므로 $n \le N$에서 $\operatorname{coef}_n(s_j) = 0$이다. $N$은 임의이므로 (2)의 (i)에 의해 $(s_j)_{j \in J}$는 합산 가능하고, $n \le N$에서
$$
\begin{aligned}
&\operatorname{coef}_n\Bigl( \sum_{j \in J} s_j \Bigr) \\
&\quad = \sum_{j \in p(E)} \sum_{i \in A_j \cap E} \operatorname{coef}_n(f_i) \\
&\quad = \sum_{i \in E} \operatorname{coef}_n(f_i)
\end{aligned}
$$
이다. 둘째 등호는 $p$를 $E$에서 $p(E)$로의 함수로 보고 쓴 유한 합의 (8)이다. (2)의 (i)에 의해 마지막 값은 $\operatorname{coef}_n\bigl(\sum_{i \in I} f_i\bigr)$이다.

$A \subseteq I$인 경우는 $J = \{0, 1\}$로 두고 $A$에서 $p = 0$, $I - A$에서 $p = 1$로 둔 것이다. $I = A \times B$이면 $p(a, b) = a$로 둔다. $a$에 대응하는 조각은 $\{a\} \times B$이고, $b$에 $(a, b)$를 대응시키는 전단사 $B \to \{a\} \times B$와 (3)의 (i)에 의해 그 조각의 합은 $\sum_{b \in B} f_{a,b}$이다. $p(a, b) = b$로 두면 셋째 식을 얻는다.

**5의 증명.** $N \ge 0$이라 하고, 두 족 $(f_i)$, $(g_i)$에 대한 (2)의 (i)의 두 유한집합의 합집합을 $E$라 하자. $E$는 두 족 모두에 통한다.

(i) $i \notin E$이고 $n \le N$이면 $f_i \pm g_i$의 $n$차 계수는 $0$이므로 (2)의 (i)에 의해 합산 가능하고, $N$차까지의 계수는 $E$ 위의 유한 합의 것과 같다. 유한 합의 (4)의 (i)에서 등식이 나온다.

(ii) $i \notin E$이면 $f_i$와 $0$의 계수가 $N$차까지 같으므로 멱급수환의 (5)의 (iii)에 의해 $h_i f_i$와 $0$의 계수도 $N$차까지 같다. 따라서 $(h_i f_i)$는 합산 가능하다. 모든 $h_i$가 $h$이면 유한 합의 (6)의 (i)에 의해 $\sum_{i \in E} h f_i = h \sum_{i \in E} f_i$이고, $\sum_{i \in E} f_i$와 $\sum_{i \in I} f_i$의 계수가 $N$차까지 같으므로 다시 멱급수환의 (5)의 (iii)에 의해 $h \sum_{i \in E} f_i$와 $h \sum_{i \in I} f_i$의 계수도 $N$차까지 같다.

(iii) $(f_i)$에 대한 (2)의 (i)의 유한집합을 $E$, $(e_j)$에 대한 것을 $E'$이라 하자. $(i, j) \notin E \times E'$이면 $i \notin E$이거나 $j \notin E'$이므로, (ii)에서와 같이 $f_i e_j$와 $0$의 계수가 $N$차까지 같다. 유한 합의 (9)에 의해 $E \times E'$은 유한집합이므로 $(f_i e_j)$는 합산 가능하다. (ii)와 (4)를 쓰면
$$
\begin{aligned}
&\sum_{(i, j) \in I \times J} f_i e_j \\
&\quad = \sum_{i \in I} \sum_{j \in J} f_i e_j \\
&\quad = \sum_{i \in I} f_i \Bigl( \sum_{j \in J} e_j \Bigr) \\
&\quad = \Bigl( \sum_{i \in I} f_i \Bigr) \Bigl( \sum_{j \in J} e_j \Bigr)
\end{aligned}
$$
이다.

**6의 증명.** $N \ge 0$이라 하고 (2)의 (i)의 $E$를 잡자. $E$의 원소마다 그것을 품는 $E_k$의 첨자 $k$가 있고, 그런 가장 작은 $k$를 쓴다([[well-ordering-principle|정렬 원리]]). $E$의 원소의 개수에 대한 귀납법으로 $E \subseteq E_K$인 $K \ge 0$이 있다. 원소를 하나 더할 때에는 두 번호 가운데 작지 않은 것을 쓰면 된다. $k \le l$이면 $E_k \subseteq E_l$이기 때문이다($l$에 대한 귀납법). $k \ge K$이면 $E \subseteq E_k$이므로 (2)의 (i)에 의해 $\sum_{i \in E_k} f_i$와 $\sum_{i \in I} f_i$의 계수가 $N$차까지 같고, 극한의 (2)에 의해 주장이 성립한다. $I = \mathbb{Z}_{\ge 0}$이면 $E_k = \{0, \dots, k\}$, $I = \mathbb{Z}$이면 $E_k = \{i \in \mathbb{Z} : -k \le i \le k\}$로 두고 유한 합의 (2)의 (i)을 쓴다.

**7의 증명.** $k$마다 (나)와 (2)의 (i)에 의해 $(f_{k,i})_{i \in I}$는 합산 가능하다. $N \ge 0$이라 하고 (나)의 $E$를 잡자. $i \notin E$이고 $n \le N$이면 $\operatorname{coef}_n(u_i)$는 충분히 큰 $k$에서의 $\operatorname{coef}_n(f_{k,i}) = 0$과 같으므로 $0$이다. 따라서 (2)의 (i)에 의해 $(u_i)_{i \in I}$도 합산 가능하고, 같은 $E$에 대하여 $\sum_{i \in I} f_{k,i}$와 $\sum_{i \in E} f_{k,i}$의 계수가 $N$차까지 같으며, $\sum_{i \in I} u_i$와 $\sum_{i \in E} u_i$의 계수도 $N$차까지 같다. 극한의 (4)를 되풀이하면($E$의 원소의 개수에 대한 귀납법) $\lim_{k \to \infty} \sum_{i \in E} f_{k,i} = \sum_{i \in E} u_i$이므로, 극한의 (2)에 의해 어떤 번호부터 $\sum_{i \in E} f_{k,i}$와 $\sum_{i \in E} u_i$의 계수가 $N$차까지 같다. 그 번호부터 $\sum_{i \in I} f_{k,i}$와 $\sum_{i \in I} u_i$의 계수가 $N$차까지 같으므로 극한의 (2)에 의해 주장이 성립한다.

**8의 증명.** $\varphi(0) = 0$이므로 $\{i \in I : \operatorname{coef}_n(f_i^{\varphi}) \ne 0\} \subseteq I_n$이고 $(f_i^{\varphi})$는 합산 가능하다. (1)과 유한 합의 (5)의 (i)에 의해 양쪽의 $n$차 계수는 모두 $\sum_{i \in I_n} \varphi(\operatorname{coef}_n(f_i))$이다.
:::

## 예시와 반례

:::example[1 이 점점 늦게 시작하는 급수들의 합]
$i \ge 0$에서 $f_i = q^i (1 - q)^{-1}$이라 합시다. $f_i$의 $n$차 계수는 $n \ge i$이면 $1$, $n < i$이면 $0$이므로 $I_n = \{0, \dots, n\}$이고 합의 $n$차 계수는 $n + 1$입니다. (5)의 (iii)으로 보면 이 합은 $\bigl(\sum_{i \ge 0} q^i\bigr)(1 - q)^{-1} = (1 - q)^{-2}$입니다.
:::

:::example[양쪽으로 끝없는 합]
$i \in \mathbb{Z}$에서 $f_i = q^{i^2}$이라 합시다. $i^2 = n$인 정수 $i$는 많아야 둘이므로 (2)의 (ii)에 의해 이 족은 합산 가능하고, 합 $\sum_{i \in \mathbb{Z}} q^{i^2}$의 계수는 $n = 0$에서 $1$, $n$이 $0$이 아닌 제곱수이면 $2$, 나머지에서 $0$입니다. 곧 $1 + 2q + 2q^4 + 2q^9 + \cdots$입니다. (6)에 의해 이것은 $\sum_{i=-k}^{k} q^{i^2}$의 계수별 극한입니다.
:::

:::example[이중합의 순서를 바꾸어 세는 약수의 개수]
$\mathbb{N} \times \mathbb{N}$으로 번호를 붙인 족 $(q^{ab})$에서 $ab = n$인 쌍 $(a, b)$는 $n \ge 1$이면 $a \le n$, $b \le n$이므로 유한 개이고 $n = 0$이면 없습니다. (2)의 (ii)에 의해 합의 $n$차 계수($n \ge 1$)는 $n$의 양의 약수의 개수입니다. $a$를 먼저 고정하면 (4)에 의해 이 합은 $\sum_{a \ge 1} q^a (1 - q^a)^{-1}$이기도 합니다.
:::

:::counterexample[묶은 뒤에만 합산 가능한 족]
$R = \mathbb{Z}$, $I = \{0, 1\} \times \mathbb{N}$이고 $f_{0,j} = 1$, $f_{1,j} = -1$(상수급수)이라 합시다. $p(a, j) = j$로 묶으면 조각마다 합이 $1 - 1 = 0$이어서 조각의 합들의 족은 합산 가능하고 합은 $0$입니다. 그러나 모든 첨자에서 상수항이 $0$이 아니므로 $I_0 = I$는 유한집합이 아니고, 전체 족은 합산 가능하지 않습니다. (4)의 가정은 전체 족에 대한 것이어야 합니다.
:::

:::counterexample[항마다 0 으로 가지만 합은 1 인 이중 열]
$k \ge 0$, $i \in \mathbb{Z}_{\ge 0}$에서 $f_{k,i}$를 $i = k$이면 $1$, 아니면 $0$으로 둡시다. $i$마다 $\lim_{k \to \infty} f_{k,i} = 0$이고 $k$마다 족은 합산 가능하지만 $\sum_{i \ge 0} f_{k,i} = 1$입니다. (7)의 조건 (나)는 성립하지 않습니다. $N = 0$일 때 모든 $k$에 통하는 유한집합 $E$가 없기 때문입니다.
:::

## 확인 질문

:::check[상수급수 $1$이 무한히 많이 되풀이되는 족은 합산 가능한가?]
아닙니다. $I$가 유한집합이 아니고 모든 $i$에서 $f_i = 1$이면 $I_0 = I$가 유한집합이 아닙니다. $R$이 $\mathbb{Z}_2$여서 $1 + 1 = 0$이어도 마찬가지입니다. 조건은 $0$이 아닌 계수가 몇 개인지만 묻고, 더한 값은 묻지 않습니다.
:::

:::check[$\sum_{i \ge 1} (q^i - q^{i+1})$은 무엇인가?]
$q$입니다. $(q^i)_{i \ge 1}$과 $(q^{i+1})_{i \ge 1}$은 둘 다 합산 가능하고, (3)의 (i)에 의해 둘째 합은 $\sum_{i \ge 2} q^i$입니다. (5)의 (i)과 (4)에 의해 두 합의 차는 $q$입니다.
:::
