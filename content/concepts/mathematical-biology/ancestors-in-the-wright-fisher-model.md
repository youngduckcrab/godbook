---
title: 라이트–피셔 모형의 조상
title_en: Ancestors in the Wright–Fisher Model
aliases: [조상 거슬러 오르기, 두 계통의 병합, 병합 세대 수, 계통의 쌍대, ancestral lineages, coalescence of two lineages]
kind: theorem
field: mathematical-biology
msc: ["92D10", "60C05"]
level: undergrad
summary: 라이트–피셔 모형을 거꾸로 보아, 지금의 개체 몇 개를 정하고 부모를 따라 거슬러 올라갈 때 조상이 모두 다를 확률을 구한다. 두 개체의 조상이 처음 같아지는 세대는 성공 확률이 1/M 인 기하분포의 값을 확률로 갖고, 거슬러 센 것과 앞으로 센 것에서 같은 이형접합도의 식이 나온다.
requires: [set, subset, function, image-and-preimage, function-composition, injective-surjective-bijective, finite-set, number-of-elements-is-unique, number-of-functions, number-of-injections, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, finite-product-of-reals, mathematical-induction, sum-over-a-finite-set, geometric-series, geometric-sequence-limit, limit-of-sum-and-product, uniform-distribution, properties-of-probability, geometric-distribution, expectation, linearity-of-expectation, expectations-of-standard-distributions, path-space-of-a-transition-matrix, wright-fisher-chain, decay-of-heterozygosity]
proof: full
sources:
  - ref: berestycki-coalescent
    loc: "2.2.2절의 라이트–피셔 모형과 Theorem 2.4 의 증명 스케치 (pp.45–46)"
    checked: original
    note: "p.45 는 새 개체마다 앞 세대에서 부모를 고르게 고르는 모형을 적고, 조상이 같은 것끼리 묶은 분할을 정한다. p.46 의 증명 스케치는 두 개체의 조상이 같아질 때까지의 시간이 성공 확률 1/N 인 기하분포를 따른다고 말한다. 출처의 N 이 이 항목의 M 이다. 출처는 시각이 정수 전체인 모형을 쓰고, 이 항목은 거슬러 올라가는 세대의 수 r 을 정해 유한한 표본공간에서 센다."
  - ref: holsinger-population-genetics
    loc: "Mathematics of the coalescent: two alleles 절 (coalescent.tex:94–180), Mathematics of the coalescent: multiple alleles 절의 앞부분 (같은 파일:182–230)"
    checked: original
    note: "94–180줄은 유전자 2N_e 개의 집단에서 두 유전자가 t 세대 전에 처음 같은 조상을 가질 확률과 그 평균 2N_e 를 적는다. 이 항목의 M 이 그 2N_e 이다. 182–230줄은 표본이 m 개일 때 한 세대에 병합이 둘 이상 일어나는 것을 무시하고 첫 병합의 확률을 m(m − 1)/2 를 2N_e 로 나눈 값으로 둔다. 이 항목의 (2)는 무시하지 않은 확률이다."
  - ref: coop-population-genetics
    loc: "Loss of heterozygosity due to drift 절의 점화식 (Chapters/genetic_drift.tex:65–95), 두 유전자의 병합 시간의 분포와 평균 (같은 파일:561–575), 표본이 셋일 때 (같은 파일:688–715)"
    checked: original
    note: "두 유전자의 부모가 같은지 다른지로 나누어 이형접합도가 한 세대마다 1 − 1/(2N) 배가 된다는 것을 보인다. (4)의 식은 그 나누기를 여러 세대에 걸쳐 한 번에 센 것이다. 561–575줄은 (3)의 (i)의 기하분포와 평균 2N 을 적는다. 반례 '셋의 병합 확률이 짝마다의 확률의 합보다 작은 예'는 688–715줄과 같은 대상이다. 출처는 셋의 부모가 한꺼번에 같을 확률 1/(2N)^2 을 아주 작은 것으로 보아 무시하고, 아무 짝도 병합하지 않을 확률을 1 − 3/(2N) 으로 어림한다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 유한한 표본공간에서 식을 전수 확인하고 설명의 거짓 문장 둘을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
크기가 $M$인 라이트–피셔 모형과 시각 $n$에 유형 $1$인 개체의 수 $Y_n$은 [[wright-fisher-chain|라이트–피셔 모형]]의 것이고, 이형접합도 $h$는 [[decay-of-heterozygosity|이형접합도의 감소]]의 것이다. 경로 공간의 기댓값 $\mathbb{E}_{i,n}$은 [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 것이고, 기하분포 $g_p$는 [[geometric-distribution|기하분포]]의 것이다. 균등 확률공간은 [[uniform-distribution|균등 분포]]의 것이며, 실수의 열의 곱(빈 곱은 $1$)은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다. 아래에서 $M$과 $r$은 자연수이고 $V = \{1, \dots, M\}$이다.

**부모와 조상.** $V$에서 $V$로의 함수 전체의 집합을 $W$라 하고, $\{1, \dots, r\}$에서 $W$로의 함수 전체의 집합을 $\Omega_r$라 하자. $\Omega_r$ 위의 균등 확률공간의 확률을 $Q_r$, 기댓값을 $\mathbb{E}_{Q_r}$로 쓴다. $\omega \in \Omega_r$에 대하여 $\omega(s)$는 $V$에서 $V$로의 함수이고, $\omega(s)(x)$를 $s - 1$세대 전의 개체 $x$의 **부모**로 읽는다. 부모는 $s$세대 전의 개체이다. $x \in V$에 대하여
$$
\begin{aligned}
A_0(x) &= x, \\
A_s(x) &= \omega(s)(A_{s-1}(x)) \\
&\qquad (1 \le s \le r)
\end{aligned}
$$
로 두고, $A_s(x)$를 지금의 개체 $x$의 $s$세대 전 **조상**(ancestor)이라 한다. 이것은 $\omega$의 함수이다.

**조상이 모두 다른 사건.** 공집합이 아닌 $K \subseteq V$와 $0 \le s \le r$인 정수 $s$에 대하여, $K$의 서로 다른 두 원소의 $s$세대 전 조상이 언제나 다른 사건을 $D_s(K)$로 쓴다. $1 \le k \le M$인 정수 $k$에 대하여 $i$번째 항이 $1 - i/M$인 길이 $k - 1$인 열의 곱을
$$
\begin{aligned}
\rho_k = {}& \Bigl(1 - \frac{1}{M}\Bigr)\Bigl(1 - \frac{2}{M}\Bigr) \\
&\cdots \Bigl(1 - \frac{k-1}{M}\Bigr)
\end{aligned}
$$
로 쓴다. $\rho_1 = 1$이다.

다음이 성립한다. (1)과 (2)에서 $K$는 원소를 $k$개 갖는 $V$의 부분집합이고 $k \ge 1$이다.

1. (부모가 모두 다를 확률) $Q_r(D_1(K)) = \rho_k$이다.
2. (여러 세대)
   - (i) $0 \le s \le r$이면 $Q_r(D_s(K)) = \rho_k^s$이다.
   - (ii) $k \ge 2$이고 $1 \le s \le r$이면 $0 < 1 - \rho_k \le 1$이고, $s - 1$세대 전의 조상은 모두 다르지만 $s$세대 전의 조상은 모두 다르지는 않을 확률은 $\rho_k^{s-1}(1 - \rho_k) = g_{1-\rho_k}(s)$이다.
3. (두 개체) $M \ge 2$이고 $x$, $y$가 $V$의 서로 다른 원소라 하자.
   - (i) $1 \le s \le r$이면 $s$가 $A_s(x) = A_s(y)$인 가장 작은 번호일 확률은 $g_{1/M}(s)$이다. 기하분포 $g_{1/M}$을 따르는 확률변수의 기댓값은 $M$이다.
   - (ii) $0 \le s \le r - 1$이고 $A_s(x) \ne A_s(y)$인 $s$의 개수를 $J$라 하면
     $$
     \mathbb{E}_{Q_r}(J) = M \Bigl(1 - \Bigl(1 - \frac{1}{M}\Bigr)^{r}\Bigr)
     $$
     이다. $r$번째 항이 이 값인 수열은 $M$으로 수렴한다.
   - (iii) $1 \le s \le r$이고 $a$, $b$가 $V$의 서로 다른 원소이면, $A_s(x) = a$이고 $A_s(y) = b$일 확률은
     $$
     \frac{1}{M(M-1)} \Bigl(1 - \frac{1}{M}\Bigr)^{s}
     $$
     이다.
4. (앞으로 센 것과 맞추기) $M$, $x$, $y$가 (3)과 같고 $S$가 원소를 $i$개 갖는 $V$의 부분집합이면, $A_r(x)$와 $A_r(y)$ 가운데 꼭 하나만 $S$에 들 확률은
   $$
   \begin{aligned}
   &\Bigl(1 - \frac{1}{M}\Bigr)^{r} \frac{M}{M-1}\, h(i) \\
   &\quad = \frac{M}{M-1}\, \mathbb{E}_{i+1,r}(h(Y_r))
   \end{aligned}
   $$
   이다.
:::

:::english
The Wright–Fisher model of size $M$ and the number $Y_n$ of individuals of type $1$ at time $n$ are as in the entry on the Wright–Fisher model, and the heterozygosity $h$ is that of the entry on the decay of heterozygosity. The expectation $\mathbb{E}_{i,n}$ on path spaces is that of the entry on path spaces over finitely many times, and the geometric distribution $g_p$ is that of the entry on the geometric distribution. Uniform probability spaces are those of the entry on uniform distributions, and the product of a list of real numbers (the empty product being $1$) is that of the entry on finite products of real numbers. Below, $M$ and $r$ are natural numbers and $V = \{1, \dots, M\}$.

**Parents and ancestors.** Let $W$ be the set of all functions from $V$ to $V$, and let $\Omega_r$ be the set of all functions from $\{1, \dots, r\}$ to $W$. Write $Q_r$ for the probability and $\mathbb{E}_{Q_r}$ for the expectation of the uniform probability space on $\Omega_r$. For $\omega \in \Omega_r$, $\omega(s)$ is a function from $V$ to $V$, and $\omega(s)(x)$ is read as the **parent** of the individual $x$ living $s - 1$ generations ago. The parent is an individual living $s$ generations ago. For $x \in V$ put
$$
\begin{aligned}
A_0(x) &= x, \\
A_s(x) &= \omega(s)(A_{s-1}(x)) \\
&\qquad (1 \le s \le r)
\end{aligned}
$$
and call $A_s(x)$ the **ancestor** $s$ generations ago of the present individual $x$. It is a function of $\omega$.

**The event that all ancestors are different.** For nonempty $K \subseteq V$ and an integer $s$ with $0 \le s \le r$, write $D_s(K)$ for the event that any two different elements of $K$ have different ancestors $s$ generations ago. For an integer $k$ with $1 \le k \le M$, write
$$
\begin{aligned}
\rho_k = {}& \Bigl(1 - \frac{1}{M}\Bigr)\Bigl(1 - \frac{2}{M}\Bigr) \\
&\cdots \Bigl(1 - \frac{k-1}{M}\Bigr)
\end{aligned}
$$
for the product of the list of length $k - 1$ whose $i$th term is $1 - i/M$. We have $\rho_1 = 1$.

The following hold. In (1) and (2), $K$ is a subset of $V$ with $k$ elements and $k \ge 1$.

1. (Probability that all parents are different) $Q_r(D_1(K)) = \rho_k$.
2. (Several generations)
   - (i) If $0 \le s \le r$, then $Q_r(D_s(K)) = \rho_k^s$.
   - (ii) If $k \ge 2$ and $1 \le s \le r$, then $0 < 1 - \rho_k \le 1$, and the probability that the ancestors $s - 1$ generations ago are all different but the ancestors $s$ generations ago are not all different is $\rho_k^{s-1}(1 - \rho_k) = g_{1-\rho_k}(s)$.
3. (Two individuals) Let $M \ge 2$ and let $x$, $y$ be different elements of $V$.
   - (i) If $1 \le s \le r$, then the probability that $s$ is the smallest index with $A_s(x) = A_s(y)$ is $g_{1/M}(s)$. A random variable following the geometric distribution $g_{1/M}$ has expected value $M$.
   - (ii) Let $J$ be the number of $s$ with $0 \le s \le r - 1$ and $A_s(x) \ne A_s(y)$. Then
     $$
     \mathbb{E}_{Q_r}(J) = M \Bigl(1 - \Bigl(1 - \frac{1}{M}\Bigr)^{r}\Bigr).
     $$
     The sequence whose $r$th term is this value converges to $M$.
   - (iii) If $1 \le s \le r$ and $a$, $b$ are different elements of $V$, then the probability that $A_s(x) = a$ and $A_s(y) = b$ is
     $$
     \frac{1}{M(M-1)} \Bigl(1 - \frac{1}{M}\Bigr)^{s}.
     $$
4. (Agreement with counting forward) If $M$, $x$, $y$ are as in (3) and $S$ is a subset of $V$ with $i$ elements, then the probability that exactly one of $A_r(x)$ and $A_r(y)$ lies in $S$ is
   $$
   \begin{aligned}
   &\Bigl(1 - \frac{1}{M}\Bigr)^{r} \frac{M}{M-1}\, h(i) \\
   &\quad = \frac{M}{M-1}\, \mathbb{E}_{i+1,r}(h(Y_r)).
   \end{aligned}
   $$
:::

## 직관

라이트–피셔 모형은 앞으로 가며 유형의 수를 셉니다. 여기서는 같은 모형을 뒤로 읽습니다. 지금의 개체 몇 개를 정해 놓고 부모, 부모의 부모를 따라갑니다. 새 개체가 저마다 부모를 고르게 고르므로, 뒤로 가는 한 걸음은 $V$에서 $V$로의 함수를 고르게 하나 고르는 일입니다.

두 개체의 부모가 같아지면 그 뒤로는 조상이 계속 같습니다. 두 줄이 한 줄로 합쳐지는 것입니다. 이것을 **병합**이라 부릅니다. 둘이 아직 합쳐지지 않았다면 다음 한 세대에 합쳐질 확률은 앞의 일과 상관없이 늘 $\frac{1}{M}$입니다. 그래서 합쳐질 때까지의 세대 수는 성공 확률이 $\frac{1}{M}$인 시행에서 처음 성공할 때까지의 횟수와 같은 꼴이고, 평균은 $M$입니다. 표본공간을 유한하게 두려고 거슬러 올라가는 세대의 수를 $r$로 정했으므로, (3)의 (ii)는 $r$세대까지만 센 평균을 구한 뒤 $r$을 키웁니다.

(4)는 두 방향의 셈을 견줍니다. $r$세대 전에 $S$에 든 개체가 유형 $1$이었다고 하면, 유형은 부모에게서 물려받으므로 왼쪽은 지금의 두 개체의 유형이 다를 확률입니다. 뒤로 보면 이것은 두 줄이 합쳐지지 않았고, 도착한 두 조상의 유형이 다르다는 뜻입니다. 앞으로 보면 $r$세대 뒤의 집단에서 서로 다른 두 개체를 골라 유형을 견주는 일입니다. 같은 식이 나옵니다.

## 증명

:::idea
한 세대의 함수를 하나 바꾸어 보며 센다. $s - 1$세대 전의 조상이 모두 다르면 그 조상들은 $V$의 원소 $k$개이고, $s$번째 함수가 그 위에서 단사일 비율은 어느 $k$개이든 $\rho_k$이다. 그래서 한 세대마다 $\rho_k$가 곱해진다.
:::

:::hint
$V$에서 $V$로의 함수 가운데 정해진 $k$개의 원소 위에서 단사인 것은 전체의 몇 분의 몇인가요?
:::

:::hint
$A_s(x) = a$, $A_s(y) = b$이고 $a \ne b$이면 $s - 1$세대 전의 두 조상은 같을 수 있나요?
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]을 "유한 합 항목"이라 한다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $|W| = M^M$이고 $\Omega_r$는 공집합이 아닌 유한집합이다. 확률은 [[uniform-distribution|균등 분포]]의 (2)에 의해 원소의 개수의 비이다.

**(가) 함수 하나의 개수.** $L$이 원소를 $k$개 갖는 $V$의 부분집합이고 $k \ge 1$이라 하자. $L$ 위로의 제한이 단사인 $f \in W$는 정확히 $\rho_k |W|$개이다. 또 $c$, $d$가 $V$의 서로 다른 원소이고 $a, b \in V$이면 $f(c) = a$, $f(d) = b$인 $f \in W$는 $|W|/M^2$개이다.

$f \in W$는 $L$ 위로의 제한과 $V - L$ 위로의 제한으로 정해지고, 두 함수는 아무렇게나 골라 이어 붙일 수 있다. 따라서 유한 합 항목의 (7)과 함수의 개수의 (3)에 의해, $L$ 위로의 제한이 정해진 집합 $\mathcal{G}$에 드는 $f$는 $|\mathcal{G}|\, M^{M-k}$개이고, 그 비율은 $|\mathcal{G}|/M^k$이다. 뒤의 주장은 $L = \{c, d\}$이고 $\mathcal{G}$의 원소가 하나인 경우이다. 앞의 주장에서는 [[number-of-injections|단사의 개수와 순열의 수]]의 (7)에 의해 $|\mathcal{G}| = P(M, k)$이다. 같은 항목의 (1)에 의해 $P(M, 1)/M = 1$이고
$$
\frac{P(M, k+1)}{M^{k+1}} = \frac{P(M, k)}{M^k} \Bigl(1 - \frac{k}{M}\Bigr)
$$
이므로, [[finite-product-of-reals|실수의 유한 곱]]의 (1)과 [[mathematical-induction|수학적 귀납법]]에 의해 $P(M, k)/M^k = \rho_k$이다.

**(나) 한 세대 더 가기.** $1 \le s \le r$이라 하자. $E \subseteq \Omega_r$이고 $\omega \in \Omega_r$마다 $G_\omega \subseteq W$가 정해져 있으며, $\omega \in E$인지와 $G_\omega$는 $j < s$인 $\omega(j)$들만으로 정해진다고 하자. 실수 $c$가 있어 모든 $\omega \in E$에서 $|G_\omega| = c|W|$이면
$$
\begin{aligned}
&Q_r(\{\omega \in E : \omega(s) \in G_\omega\}) \\
&\quad = c\, Q_r(E)
\end{aligned}
$$
이다.

$\Omega_r$를 $s$가 아닌 자리의 값이 모두 같은 것끼리 나누자. 조각 하나는 $\omega(s)$만 $W$ 전체를 움직이는 원소 $|W|$개로 이루어지고, 그 안에서 $\omega \in E$인지와 $G_\omega$는 변하지 않는다. $E$에 드는 조각에는 $E$의 원소가 $|W|$개, 왼쪽 사건의 원소가 $c|W|$개 있고, 나머지 조각에는 둘 다 없다. 유한 합 항목의 (6)과 (4)의 (iv)로 조각마다 더하면 왼쪽 사건의 원소의 개수는 $c|E|$이다.

**(1)과 (2)의 증명.** $D_0(K) = \Omega_r$이므로 $s = 0$이면 (2)의 (i)은 $1 = 1$이다. $1 \le s \le r$이라 하자. $A_{s-1}$은 $j < s$인 $\omega(j)$들만으로 정해진다. $A_s$는 $A_{s-1}$과 $\omega(s)$의 [[function-composition|합성]]이므로, $\omega \in D_s(K)$인 것은 정확히 $\omega \in D_{s-1}(K)$이고 $\omega(s)$가 $A_{s-1}$에 의한 $K$의 [[image-and-preimage|상]] 위에서 단사일 때이다. $\omega \in D_{s-1}(K)$이면 그 상은 원소를 $k$개 갖는다. (가)와 (나)에 의해
$$
Q_r(D_s(K)) = \rho_k\, Q_r(D_{s-1}(K))
$$
이고, 귀납법에 의해 (2)의 (i)이 성립한다. $s = 1$이면 (1)이다.

(2)의 (ii): $1 \le i \le M$이면 $0 \le 1 - i/M \le 1$이므로 실수의 유한 곱의 (1)에 의해 $0 \le \rho_k \le \rho_2 = 1 - \frac{1}{M} < 1$이고, $0 < 1 - \rho_k \le 1$이다. 위에서 $D_s(K) \subseteq D_{s-1}(K)$이므로 [[properties-of-probability|확률의 기본 성질]]의 (1)에 의해 구하는 확률은 $\rho_k^{s-1} - \rho_k^s$이고, 이것은 기하분포의 정의에 의해 $g_{1-\rho_k}(s)$이다.

**(3)의 증명.** $K = \{x, y\}$로 두면 $k = 2$이고 $1 - \rho_2 = \frac{1}{M}$이다. (i) $D_0(K), D_1(K), \dots$는 차례로 앞의 것에 포함되므로, $s$가 $A_s(x) = A_s(y)$인 가장 작은 번호인 사건은 $D_{s-1}(K) - D_s(K)$이다. (2)의 (ii)에 의해 그 확률은 $g_{1/M}(s)$이다. 기댓값은 [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (2)이다.

(ii) $J$는 $0 \le s \le r - 1$에서 지시확률변수 $\chi_{D_s(K)}$를 더한 것이다. [[linearity-of-expectation|기댓값의 선형성]]의 (5)의 (ii)와 [[expectation|기댓값]]의 (4)에 의해 $\mathbb{E}_{Q_r}(J)$는 $s$번째 항이 $\bigl(1 - \frac{1}{M}\bigr)^{s-1}$인 길이 $r$인 합이고, [[geometric-series|등비급수]]의 (1)에 의해 진술의 값이다. $0 < 1 - \frac{1}{M} < 1$이므로 [[geometric-sequence-limit|등비수열의 극한]]의 (1)과 [[limit-of-sum-and-product|극한의 사칙연산]]의 (5)에 의해 극한은 $M$이다.

(iii) $a \ne b$이므로 $A_s(x) = a$, $A_s(y) = b$이면 $\omega \in D_s(K) \subseteq D_{s-1}(K)$이다. $\omega \in D_{s-1}(K)$이면 $A_{s-1}(x) \ne A_{s-1}(y)$이므로, (가)의 뒤의 주장에 의해 $f(A_{s-1}(x)) = a$, $f(A_{s-1}(y)) = b$인 $f \in W$는 $|W|/M^2$개이다. (나)와 (2)의 (i)에 의해 확률은
$$
\begin{aligned}
&\frac{1}{M^2} \Bigl(1 - \frac{1}{M}\Bigr)^{s-1} \\
&\quad = \frac{1}{M(M-1)} \Bigl(1 - \frac{1}{M}\Bigr)^{s}
\end{aligned}
$$
이다. 등식은 $1 - \frac{1}{M} = \frac{M-1}{M}$에서 나온다.

**(4)의 증명.** $a$와 $b$ 가운데 꼭 하나만 $S$에 드는 순서쌍 $(a, b)$는 $2i(M - i)$개이고 모두 $a \ne b$이다. 이 순서쌍마다 (3)의 (iii)을 $s = r$로 쓰고 확률의 기본 성질의 (3)으로 더하면 구하는 확률은
$$
\begin{aligned}
&\frac{2i(M - i)}{M(M-1)} \Bigl(1 - \frac{1}{M}\Bigr)^{r} \\
&\quad = \Bigl(1 - \frac{1}{M}\Bigr)^{r} \frac{M}{M-1}\, h(i)
\end{aligned}
$$
이다. 이형접합도의 감소의 (2)에 의해 $\bigl(1 - \frac{1}{M}\bigr)^{r} h(i) = \mathbb{E}_{i+1,r}(h(Y_r))$이다.
:::

## 예시와 반례

:::example[개체가 열인 집단에서 둘과 셋의 조상]
$M = 10$이라 합시다. 두 개체의 조상이 세 세대 전까지도 다를 확률은 $0.9^3 = 0.729$입니다. 세 개체이면 $\rho_3 = 0.9 \cdot 0.8 = 0.72$이므로, 두 세대 전의 조상이 모두 다를 확률은 $0.72^2 = 0.5184$입니다. 두 개체의 조상이 처음 같아지는 세대의 평균은 (3)의 뜻으로 $10$입니다.
:::

:::example[개체가 넷이고 한 세대만 거슬러 갈 때]
$M = 4$, $r = 1$이고 $S$의 원소가 하나라 합시다. (4)의 왼쪽은 $\frac{3}{4} \cdot \frac{4}{3}\, h(1) = h(1) = \frac{3}{8}$입니다. 직접 세어 봅시다. 두 개체의 부모의 순서쌍은 $16$가지가 고르게 나오고, 꼭 하나만 $S$에 드는 것은 $2 \cdot 1 \cdot 3 = 6$가지입니다. $\frac{6}{16} = \frac{3}{8}$으로 같습니다.
:::

:::counterexample[셋의 병합 확률이 짝마다의 확률의 합보다 작은 예]
$M = 10$에서 세 개체의 부모 가운데 같은 것이 있을 확률은 $1 - \rho_3 = 0.28$입니다. 짝은 셋이고 짝마다 부모가 같을 확률은 $0.1$인데, 이것을 더한 $0.3$보다 작습니다. 셋의 부모가 한꺼번에 같을 확률 $0.01$이 세 짝에서 모두 세어졌기 때문입니다. $0.3 - 2 \cdot 0.01 = 0.28$입니다.
:::

:::counterexample[거슬러 가지 않으면 (4)의 식이 맞지 않는 예]
$M = 2$, $x = 1$, $y = 2$, $S = \{1\}$이라 합시다. 한 세대도 거슬러 가지 않으면 $A_0(x) = 1$, $A_0(y) = 2$이므로 꼭 하나만 $S$에 들 확률은 $1$이고, (4)의 식에 $r = 0$을 넣은 값도 $2h(1) = 1$입니다. 그러나 $M = 3$이면 같은 $x$, $y$, $S$에서 확률은 여전히 $1$인데 식의 값은 $\frac{3}{2} h(1) = \frac{2}{3}$입니다. 정해 놓은 두 개체는 고르게 고른 두 개체가 아닙니다. 한 세대라도 거슬러 가면 (3)의 (iii)처럼 서로 다른 조상의 순서쌍이 모두 같은 확률로 나오므로 이 차이가 사라집니다.
:::

## 확인 질문

:::check[개체가 넷인 집단 전체를 보면, 부모가 모두 다를 확률은 얼마이고 그것은 무슨 뜻인가?]
$K = V$이면 $k = M = 4$이고 $\rho_4 = \frac{3}{4} \cdot \frac{2}{4} \cdot \frac{1}{4} = \frac{3}{32}$입니다. 네 개체의 부모가 모두 다르다는 것은 앞 세대의 네 개체가 저마다 자손을 꼭 하나씩 남겼다는 뜻입니다. 나머지 확률 $\frac{29}{32}$로 앞 세대의 누군가는 자손을 남기지 못합니다.
:::

:::check[개체가 다섯일 때 정한 두 개체의 조상이 세 세대 안에 같아질 확률은?]
(2)의 (i)에서 $k = 2$, $s = 3$으로 두면 세 세대 전의 조상이 다를 확률은 $\left(\frac{4}{5}\right)^3 = \frac{64}{125}$입니다. 한 번 같아진 조상은 계속 같으므로 구하는 확률은 $1 - \frac{64}{125} = \frac{61}{125}$입니다.
:::
