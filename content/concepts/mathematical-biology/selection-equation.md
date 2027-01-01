---
title: 선택 방정식
title_en: The Selection Equation
aliases: [이산시간 선택 방정식, 적합도, 적합도 행렬, 주변 적합도, 평균 적합도, 반수체 선택 방정식, 선택 모형, selection dynamics, fitness, fitness matrix, marginal fitness, mean fitness, haploid selection, multiplicative fitness]
kind: theorem
field: mathematical-biology
msc: ["92D15", "37N25"]
level: undergrad
summary: 유전자형마다 살아남는 정도를 적은 적합도 행렬로 한 세대 뒤의 대립유전자 빈도를 정하는 식을 세우고, 생존과 무작위 교배를 거친 계산에서 이 식이 나온다는 것을 보인다. 적합도를 모두 같은 배로 늘려도 같다는 것, 고정점의 판정, 적합도가 곱의 꼴일 때의 명시적인 해와 극한을 구한다.
requires: [set, function, matrix, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, finite-sum-of-reals, linearity-and-order-of-finite-sums, sum-over-a-finite-set, maximum-of-finite-set, mathematical-induction, limit-of-sequence, limit-of-sum-and-product, geometric-sequence-limit, matrix-vector-product, standard-inner-product, componentwise-order-on-rn, matrix-game, iterates-of-a-map, irreducible-nonnegative-matrix, hardy-weinberg-law]
proof: full
sources:
  - ref: burger-migration-selection
    loc: "2.2절 Evolutionary dynamics under selection, 식 (2.3)–(2.7), p.9, 식 (2.8), (2.9)와 Example 2.1 의 (2.11), p.10, 식 (2.14), p.11"
    checked: original
    note: "(2.3), (2.4), (2.6)이 평균 적합도, 주변 적합도, 선택 방정식이고, 그 앞의 P*_ij = w_ijp_ip_j/w̄ 가 (1)의 식이다. 상수배에 변하지 않는다는 것과 곱셈적 적합도, 그것이 반수체 집단의 식과 같다는 것은 p.10 에, 명시적인 해는 (2.11)에 있다. 고정점의 식은 (2.14)이다. 출처는 적합도가 대칭이라고 둔다. 이 항목은 w̄ 가 양수인 점에서만 식을 정하고, (2)부터는 대칭을 가정하지 않는다."
  - ref: holsinger-population-genetics
    loc: "Genotype and allele frequencies 절 (selection.tex:252–330), Selection acts on relative viability 절 (selection.tex:332–389), Marginal fitnesses 절 (selection.tex:391–425)"
    checked: original
    note: "출처는 대립유전자가 둘일 때 생존 확률에서 p' 의 식을 끌어낸다. 적합도에 같은 양수를 곱해도 식이 같다는 것은 332–389줄, 주변 적합도로 적은 식은 391–425줄에 있다."
  - ref: coop-population-genetics
    loc: "Haploid selection model 절 (One_locus_selection.tex:33–134), Diploid model 절 (One_locus_selection.tex:173–281), 주변 적합도 (같은 파일:339–365)"
    checked: original
    note: "반수체의 식과 그 해가 앞 절에, 살아남은 개체를 세어 p_{t+1} 의 식을 얻는 계산이 뒤 절에 있다. 두 절 모두 대립유전자가 둘이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$Wp$는 [[matrix-vector-product|행렬과 벡터의 곱]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], $\operatorname{Mix}_n$은 [[matrix-game|행렬 게임과 혼합 전략]]의 것이고, 비음행렬은 성분이 모두 $0$ 이상인 행렬이다([[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]]). $x \in \mathbb{R}^n$에 대하여 $x > 0$은 모든 성분이 양수라는 뜻이다([[componentwise-order-on-rn|성분별 순서]]). 대립유전자, 유전자형, 대립유전자 빈도, 무작위 교배, 이배체와 반수체는 [[hardy-weinberg-law|하디–바인베르크 법칙]]의 것이다. $n$은 대립유전자의 수이고, $\operatorname{Mix}_n$의 원소를 **빈도**(frequency vector)라고도 부른다.

**적합도.** 살아남아 자손을 남기는 정도를 비로 나타내는 $0$ 이상인 수를 **적합도**(fitness)라 한다. 통계의 적합도 검정에 나오는 적합도와는 다른 말이다. 유전자형 $(i, j)$의 적합도를 $(i, j)$ 성분 $w_{i,j}$로 하는 대칭인 $n \times n$ 비음행렬 $W$를 **적합도 행렬**(fitness matrix)이라 한다.

**선택 방정식.** $W$가 $n \times n$ 비음행렬이라 하자. 대칭은 가정하지 않는다. $p \in \operatorname{Mix}_n$에 대하여 $(Wp)_i$를 대립유전자 $i$의 **주변 적합도**(marginal fitness)라 하고
$$
\bar w(p) = \langle p, Wp \rangle = \sum_{i=1}^{n} p_i\,(Wp)_i
$$
를 **평균 적합도**(mean fitness)라 한다. $\mathcal{D}_W = \{p \in \operatorname{Mix}_n : \bar w(p) > 0\}$이라 하고, $p \in \mathcal{D}_W$에서 $F_W(p) \in \mathbb{R}^n$을
$$
F_W(p)_i = \frac{p_i\,(Wp)_i}{\bar w(p)}
$$
로 정한다. 지금의 빈도가 $p$일 때 한 세대 뒤의 빈도를 $F_W(p)$로 놓는 것을 **선택 방정식**(selection equation)이라 한다.

**반수체.** $g \in \mathbb{R}^n$이고 $g > 0$이라 하자. $g_i$를 대립유전자 $i$의 적합도로 보고, $p \in \operatorname{Mix}_n$에서
$$
H_g(p)_i = \frac{g_i\,p_i}{\langle g, p \rangle}
$$
로 정한다. 이것을 **반수체 선택 방정식**이라 하고 $\langle g, p \rangle$를 이때의 평균 적합도라 한다.

1. (생존과 교배) $W$가 적합도 행렬이고 $p \in \mathcal{D}_W$라 하자. $(i, j)$ 성분이
   $$
   x^{*}_{i,j} = \frac{w_{i,j}\,p_i\,p_j}{\bar w(p)}
   $$
   인 행렬 $X^{*}$은 유전자형 빈도이고 그 대립유전자 빈도는 $F_W(p)$이다. 따라서 $X^{*}$에서 무작위 교배로 얻은 유전자형 빈도의 $(i, j)$ 성분은 $F_W(p)_i\,F_W(p)_j$이다.

아래 (2)–(4)에서 $W$는 비음행렬이고 $p \in \mathcal{D}_W$이다.

2. (같은 배로 늘리기) $c > 0$이면 $\mathcal{D}_{cW} = \mathcal{D}_W$이고 $F_{cW}(p) = F_W(p)$이다.
3. (빈도는 빈도로) $F_W(p) \in \operatorname{Mix}_n$이다. $F_W(p)_i > 0$인 것은 정확히 $p_i > 0$이고 $(Wp)_i > 0$일 때이다. $W$의 모든 성분이 양수이면 $\mathcal{D}_W = \operatorname{Mix}_n$이고, $F_W(p)_i > 0$인 것은 정확히 $p_i > 0$일 때이다.
4. (고정점) 다음 셋은 서로 동치이다.
   - (가) $F_W(p) = p$이다.
   - (나) $p_i > 0$인 모든 $i$에서 $(Wp)_i = \bar w(p)$이다.
   - (다) $p_i > 0$인 모든 $i$에서 $(Wp)_i$의 값이 같다.
5. (반수체의 해) $g \in \mathbb{R}^n$, $g > 0$이고 $p \in \operatorname{Mix}_n$이라 하자.
   - (i) 모든 $i$, $j$에서 $w_{i,j} = g_ig_j$이면 $\mathcal{D}_W = \operatorname{Mix}_n$이고 $F_W = H_g$이며 $\bar w(p) = \langle g, p \rangle^2$이다.
   - (ii) $H_g(p) \in \operatorname{Mix}_n$이고, $0$ 이상인 모든 정수 $t$와 모든 $i$에서
     $$
     H_g^t(p)_i = \frac{p_i\,g_i^t}{\sum_{j=1}^{n} p_j\,g_j^t}
     $$
     이다. 여기서 $H_g^t$은 [[iterates-of-a-map|반복]]이다.
   - (iii) $S = \{i : p_i > 0\}$이라 하고, $m$을 $i \in S$에서 $g_i$의 최댓값, $S_m = \{i \in S : g_i = m\}$이라 하자. $t \to \infty$일 때 $H_g^t(p)_i$는 $i \in S_m$이면 $p_i / \sum_{j \in S_m} p_j$로, $i \notin S_m$이면 $0$으로 수렴한다.
:::

:::english
Here $Wp$ is the product of a matrix and a vector, $\langle \cdot, \cdot \rangle$ is the standard inner product, $\operatorname{Mix}_n$ is that of the entry on matrix games and mixed strategies, and a nonnegative matrix is a matrix whose entries are all at least $0$. For $x \in \mathbb{R}^n$, $x > 0$ means that every component is positive. Alleles, genotypes, allele frequencies, random mating, diploid and haploid are as in the entry on the Hardy–Weinberg law. The number $n$ is the number of alleles, and the elements of $\operatorname{Mix}_n$ are also called **frequency vectors**.

**Fitness.** A number at least $0$ that expresses, up to proportion, the extent of surviving and leaving offspring is called a **fitness**. It is unrelated to the goodness of fit in statistics. A symmetric nonnegative $n \times n$ matrix $W$ whose $(i, j)$ entry $w_{i,j}$ is the fitness of the genotype $(i, j)$ is called a **fitness matrix**.

**The selection equation.** Let $W$ be a nonnegative $n \times n$ matrix. Symmetry is not assumed. For $p \in \operatorname{Mix}_n$ we call $(Wp)_i$ the **marginal fitness** of the allele $i$ and
$$
\bar w(p) = \langle p, Wp \rangle = \sum_{i=1}^{n} p_i\,(Wp)_i
$$
the **mean fitness**. Let $\mathcal{D}_W = \{p \in \operatorname{Mix}_n : \bar w(p) > 0\}$, and for $p \in \mathcal{D}_W$ define $F_W(p) \in \mathbb{R}^n$ by
$$
F_W(p)_i = \frac{p_i\,(Wp)_i}{\bar w(p)}.
$$
Taking $F_W(p)$ as the frequencies one generation later when the present frequencies are $p$ is called the **selection equation**.

**Haploids.** Let $g \in \mathbb{R}^n$ with $g > 0$. We regard $g_i$ as the fitness of the allele $i$ and define, for $p \in \operatorname{Mix}_n$,
$$
H_g(p)_i = \frac{g_i\,p_i}{\langle g, p \rangle}.
$$
This is called the **haploid selection equation**, and $\langle g, p \rangle$ is the mean fitness in this case.

1. (Survival and mating) Let $W$ be a fitness matrix and $p \in \mathcal{D}_W$. The matrix $X^{*}$ with $(i, j)$ entry
   $$
   x^{*}_{i,j} = \frac{w_{i,j}\,p_i\,p_j}{\bar w(p)}
   $$
   is a matrix of genotype frequencies, and its allele frequencies are $F_W(p)$. Hence the $(i, j)$ entry of the genotype frequencies obtained from $X^{*}$ by random mating is $F_W(p)_i\,F_W(p)_j$.

In (2)–(4) below, $W$ is a nonnegative matrix and $p \in \mathcal{D}_W$.

2. (Scaling) If $c > 0$, then $\mathcal{D}_{cW} = \mathcal{D}_W$ and $F_{cW}(p) = F_W(p)$.
3. (Frequencies go to frequencies) We have $F_W(p) \in \operatorname{Mix}_n$. We have $F_W(p)_i > 0$ exactly when $p_i > 0$ and $(Wp)_i > 0$. If all entries of $W$ are positive, then $\mathcal{D}_W = \operatorname{Mix}_n$, and $F_W(p)_i > 0$ exactly when $p_i > 0$.
4. (Fixed points) The following three statements are equivalent.
   - (a) $F_W(p) = p$.
   - (b) $(Wp)_i = \bar w(p)$ for every $i$ with $p_i > 0$.
   - (c) The value $(Wp)_i$ is the same for every $i$ with $p_i > 0$.
5. (Solution for haploids) Let $g \in \mathbb{R}^n$, $g > 0$, and $p \in \operatorname{Mix}_n$.
   - (i) If $w_{i,j} = g_ig_j$ for all $i$, $j$, then $\mathcal{D}_W = \operatorname{Mix}_n$, $F_W = H_g$ and $\bar w(p) = \langle g, p \rangle^2$.
   - (ii) We have $H_g(p) \in \operatorname{Mix}_n$, and for every integer $t \ge 0$ and every $i$
     $$
     H_g^t(p)_i = \frac{p_i\,g_i^t}{\sum_{j=1}^{n} p_j\,g_j^t}.
     $$
     Here $H_g^t$ is the iterate.
   - (iii) Let $S = \{i : p_i > 0\}$, let $m$ be the maximum of $g_i$ over $i \in S$, and let $S_m = \{i \in S : g_i = m\}$. As $t \to \infty$, $H_g^t(p)_i$ converges to $p_i / \sum_{j \in S_m} p_j$ if $i \in S_m$ and to $0$ if $i \notin S_m$.
:::

## 직관

[[hardy-weinberg-law|하디–바인베르크 법칙]]에서는 모든 개체가 똑같이 살아남았습니다. 이제 유전자형마다 살아남는 정도를 다르게 둡니다. 유전자형 $(i, j)$가 살아남는 비율이 $w_{i,j}$이면 태어날 때 $p_ip_j$이던 몫은 $w_{i,j}p_ip_j$로 줄어듭니다. 줄어든 몫을 모두 더한 것이 평균 적합도 $\bar w(p)$이고, 그것으로 나누어야 다시 비율이 됩니다.

대립유전자 $i$의 편에서 보면 짝이 $j$일 확률이 $p_j$입니다. 그래서 $i$가 평균으로 누리는 적합도가 $(Wp)_i = \sum_j w_{i,j}p_j$입니다. 식은 이렇게 읽힙니다.
$$
\frac{\text{다음 빈도}}{\text{지금 빈도}} = \frac{\text{주변 적합도}}{\text{평균 적합도}}
$$
집단에 있는 대립유전자 가운데 평균보다 나은 것은 늘고 못한 것은 줄어듭니다. 늘지도 줄지도 않으려면 남아 있는 대립유전자가 모두 평균과 같아야 합니다.

주변 적합도는 $p$에 따라 달라집니다. 같은 대립유전자라도 흔할 때와 드물 때 만나는 짝이 다르기 때문입니다. 반수체에서는 짝이 없으므로 $g_i$가 그대로 있고, 그래서 식이 한 번에 풀립니다.

적합도는 비만 중요합니다. 모두 두 배로 늘리면 분자와 분모가 같이 두 배가 됩니다. 그래서 가장 큰 적합도를 $1$로 놓고 계산해도 됩니다.

## 증명

:::idea
(1)은 행의 합을 계산하면 된다. (2)–(4)는 정의에서 나온다. (5)의 (ii)는 나누기를 마지막에 한 번만 해도 된다는 것을 귀납법으로 보이는 것이고, (iii)은 분자와 분모를 $m^t$으로 나눈다.
:::

:::hint
$X^{*}$의 $i$번째 행의 합에서 $p_i$를 묶어 내면 남는 것은 $(Wp)_i$이다.
:::

:::hint
(4)의 (다)에서 공통의 값을 $c$라 하고 $\bar w(p)$를 계산해 본다. $p_i = 0$인 항은 합에 보태는 것이 없다.
:::

:::proof
첨자의 범위는 모두 $\{1, \dots, n\}$이다. $W$의 성분과 $p_i$가 $0$ 이상이므로 $(Wp)_i \ge 0$이다.

**(1)** $x^{*}_{i,j} \ge 0$이고, $W$가 대칭이므로 $x^{*}_{i,j} = x^{*}_{j,i}$이다. $i$번째 행의 합은
$$
\begin{aligned}
\sum_{j} x^{*}_{i,j} &= \frac{p_i}{\bar w(p)} \sum_{j} w_{i,j}\,p_j \\
&= \frac{p_i\,(Wp)_i}{\bar w(p)} = F_W(p)_i
\end{aligned}
$$
이다. 이것을 $i$에 대해 더하면 $\bar w(p)/\bar w(p) = 1$이므로 $X^{*}$은 유전자형 빈도이고, 그 대립유전자 빈도는 $F_W(p)$이다. 마지막 문장은 무작위 교배의 정의이다.

**(2)** $(cW)p = c(Wp)$이므로 $\langle p, (cW)p \rangle = c\,\bar w(p)$이다. $c > 0$이므로 이것이 양수인 것은 정확히 $\bar w(p) > 0$일 때이고, 이때 분자와 분모의 $c$가 약분된다.

**(3)** $F_W(p)_i \ge 0$이고 합은 $\bar w(p)/\bar w(p) = 1$이므로 $F_W(p) \in \operatorname{Mix}_n$이다. $F_W(p)_i$는 $0$ 이상인 두 수 $p_i$, $(Wp)_i$의 곱을 양수로 나눈 것이므로 둘째 문장이 성립한다. $W$의 성분이 모두 양수이고 $p \in \operatorname{Mix}_n$이면 $p_k > 0$인 $k$가 있으므로 모든 $i$에서 $(Wp)_i \ge w_{i,k}p_k > 0$이다. 따라서 $\bar w(p) \ge p_k(Wp)_k > 0$이고, 남은 것은 둘째 문장에서 나온다.

**(4)** $F_W(p)_i - p_i = p_i\bigl((Wp)_i - \bar w(p)\bigr)/\bar w(p)$이다. 이것이 모든 $i$에서 $0$인 것은 정확히 (나)일 때이다. (나)이면 (다)이다. (다)이고 공통의 값이 $c$이면 $\bar w(p) = \sum_i p_i(Wp)_i = c\sum_i p_i = c$이므로 (나)이다.

**(5)** (i) $(Wp)_i = g_i\sum_j g_jp_j = g_i\langle g, p \rangle$이므로 $\bar w(p) = \langle g, p \rangle \sum_i p_ig_i = \langle g, p \rangle^2$이다. $g > 0$이고 $p \in \operatorname{Mix}_n$이므로 $\langle g, p \rangle > 0$이다. 따라서 $\mathcal{D}_W = \operatorname{Mix}_n$이고
$$
F_W(p)_i = \frac{p_i\,g_i\,\langle g, p \rangle}{\langle g, p \rangle^2} = H_g(p)_i
$$
이다.

(ii) (i)과 (3)에 의해 $H_g(p) \in \operatorname{Mix}_n$이다. $\sigma_t = \sum_j p_jg_j^t$이라 하자. 모든 $g_j > 0$이므로 $\sigma_t > 0$이다. $t = 0$이면 $\sigma_0 = 1$이고 식의 오른쪽은 $p_i$이다. $t$에서 식이 성립하면 $q = H_g^t(p)$에 대하여 $\langle g, q \rangle = \sum_j g_j\,p_jg_j^t/\sigma_t = \sigma_{t+1}/\sigma_t$이므로
$$
H_g(q)_i = \frac{g_i\,p_i\,g_i^t}{\sigma_t} \cdot \frac{\sigma_t}{\sigma_{t+1}} = \frac{p_i\,g_i^{t+1}}{\sigma_{t+1}}
$$
이다. 귀납법에 의해 모든 $t$에서 성립한다.

(iii) 합이 $1$이므로 $S \ne \emptyset$이고 $m > 0$이다. (ii)의 분자와 분모를 $m^t$으로 나누고 $r_i = g_i/m$이라 하면
$$
H_g^t(p)_i = \frac{p_i\,r_i^t}{\sum_{j \in S} p_j\,r_j^t}
$$
이다($p_j = 0$인 항은 $0$이다). $j \in S_m$이면 $r_j = 1$이고, $j \in S$이고 $j \notin S_m$이면 $0 < r_j < 1$이므로 [[geometric-sequence-limit|거듭제곱 수열의 극한]]의 (1)에 의해 $r_j^t$은 $0$으로 수렴한다. 따라서 분모는 $\sum_{j \in S_m} p_j > 0$으로 수렴한다. 분자는 $i \in S_m$이면 $p_i$이고, $i \in S$이고 $i \notin S_m$이면 $0$으로 수렴하며, $i \notin S$이면 $0$이다. [[limit-of-sum-and-product|극한의 연산]]에 의해 결론이 나온다.
:::

## 예시와 반례

:::example[대립유전자가 둘일 때 한 세대]
만든 수로 계산합니다.
$$
W = \begin{pmatrix} \frac12 & 1 \\ 1 & \frac34 \end{pmatrix}, \quad p = \left(\tfrac12, \tfrac12\right)
$$
이라 합시다. $Wp = \left(\frac34, \frac78\right)$이고 $\bar w(p) = \frac12 \cdot \frac34 + \frac12 \cdot \frac78 = \frac{13}{16}$입니다. 따라서
$$
F_W(p) = \left(\tfrac{3/8}{13/16}, \tfrac{7/16}{13/16}\right) = \left(\tfrac{6}{13}, \tfrac{7}{13}\right)
$$
입니다. 주변 적합도가 평균보다 낮은 $1$은 줄고 $2$는 늘었습니다.
:::

:::example[반수체에서 가장 나은 것이 둘일 때]
$g = (1, 2, 2)$, $p = \left(\frac12, \frac16, \frac13\right)$이라 합시다. (5)의 (iii)에서 $m = 2$이고 $S_m = \{2, 3\}$이므로 $H_g^t(p)$는 $\left(0, \frac13, \frac23\right)$으로 갑니다. 적합도가 같은 $2$와 $3$의 비 $1 : 2$는 처음부터 끝까지 그대로입니다. 극한은 $g$만이 아니라 출발점에도 기댑니다.

$p = e_1$이면 $S = \{1\}$이고 $m = 1$이므로 $e_1$에 그대로 있습니다. 적합도가 더 큰 대립유전자가 있어도 집단에 없으면 나타나지 않습니다.
:::

:::counterexample[평균 적합도가 0 이면 식이 없다]
$W = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$은 이형접합만 살아남는 적합도 행렬입니다. $p = e_1$이면 모든 개체가 $(1, 1)$이므로 아무도 살아남지 않고 $\bar w(e_1) = 0$입니다. 나눌 수 없으므로 $F_W(e_1)$은 정하지 않습니다. $p = \left(\frac13, \frac23\right)$에서는 $Wp = \left(\frac23, \frac13\right)$, $\bar w(p) = \frac49$이고 $F_W(p) = \left(\frac12, \frac12\right)$입니다.
:::

:::counterexample[적합도에 0 이 있으면 대립유전자가 한 번에 사라질 수 있다]
$W = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$이고 $p = \left(\frac12, \frac12\right)$이면 $Wp = \left(0, \frac12\right)$이므로 $F_W(p) = (0, 1)$입니다. $p_1 > 0$인데 다음 빈도는 $0$입니다. (3)의 마지막 문장에서 모든 성분이 양수라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[모든 적합도에 같은 양수를 더해도 식이 같을까요?]
같지 않을 수 있습니다. 같은 양수를 더하면 평균 적합도도 그만큼 커지므로 평균 적합도가 양수이던 빈도에서 (4)의 판정은 그대로이지만, 비 $(Wp)_i/\bar w(p)$는 $1$에 가까워지거나 그대로입니다. 반수체에서 $g = (1, 2)$, $p = \left(\frac12, \frac12\right)$이면 $H_g(p) = \left(\frac13, \frac23\right)$이지만 $g = (2, 3)$이면 $\left(\frac25, \frac35\right)$입니다.
:::

:::check[적합도가 곱 꼴인 이배체 집단과 반수체 집단에서 평균 적합도는 같은 수일까요?]
빈도의 움직임은 같지만 평균 적합도의 정의가 다릅니다. (5)의 (i)에서 이배체 쪽은 $\langle g, p \rangle^2$이고 반수체 쪽은 $\langle g, p \rangle$입니다. 벌이 둘이므로 제곱이 되었습니다. $\langle g, p \rangle = 1$일 때만 두 수가 같습니다.
:::
