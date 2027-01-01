---
title: 하디–바인베르크 법칙
title_en: The Hardy–Weinberg Law
aliases: [하디-바인베르크 법칙, 하디–바인베르크 평형, 하디–바인베르크 비율, 무작위 교배, 유전자형 빈도, 대립유전자 빈도, 이형접합도, 동형접합, 이형접합, Hardy-Weinberg principle, Hardy-Weinberg equilibrium, Hardy-Weinberg proportions, random mating, genotype frequency, allele frequency, heterozygosity]
kind: theorem
field: mathematical-biology
msc: ["92D10"]
level: undergrad
summary: 개체마다 대립유전자를 두 벌 갖는 집단에서 유전자형의 빈도와 대립유전자의 빈도를 정하고, 부모를 서로 독립으로 고르는 무작위 교배를 한 번 하면 유전자형의 빈도가 대립유전자 빈도의 곱이 되어 그 뒤로 변하지 않는다는 것을 보인다. 이 꼴인 것의 판정과 이형접합도의 최댓값도 구한다.
requires: [set, function, matrix, real-number-arithmetic, order-properties-of-reals, finite-sum-of-reals, linearity-and-order-of-finite-sums, sum-over-a-finite-set, mathematical-induction, linear-independence, rank-of-a-matrix, matrix-game, iterates-of-a-map, discrete-probability-space]
proof: full
sources:
  - ref: burger-migration-selection
    loc: "2.1절 The Hardy–Weinberg Law, pp.7–8, 식 (2.1), (2.2)"
    checked: original
    note: "출처도 순서 있는 유전자형의 빈도 P_ij 를 쓰고, 이형접합 A_iA_j 의 빈도는 P_ij + P_ji = 2P_ij 라고 적는다. 대립유전자 빈도의 식과 P_ij' = p_ip_j 는 p.8 에 번호 없이 적혀 있다. (2.1)은 대립유전자 빈도가 변하지 않는다는 식 p_i' = p_i 이고, (2.2)는 하디–바인베르크 평형을 정하는 식 P_ij = p_ip_j 이다. 이 항목의 x_{i,j} 가 그 P_ij 이다."
  - ref: holsinger-population-genetics
    loc: "Derivation of the Hardy-Weinberg principle 절 (hardy-weinberg.tex:81–214), The Hardy-Weinberg principle 절 (hardy-weinberg.tex:216–226), Self-fertilization 절 (inbreeding.tex:86–198)"
    checked: original
    note: "출처는 대립유전자가 둘일 때 교배표로 새 유전자형의 빈도를 계산한다. 출처의 x_12 는 순서를 가리지 않은 이형접합의 빈도라서 이 항목의 2x_{1,2} 이고, p = x_11 + x_12/2 는 이 항목의 p_1 = x_{1,1} + x_{1,2} 와 같다. 이 항목의 (1)은 대립유전자가 몇 가지이든 같은 계산을 확률공간으로 적은 것이다. 출처가 번호를 붙여 적은 여덟 가지 가정 가운데 몇 가지를 직관에서 말한다. 반례 '부모를 끼리끼리 고르면 비율이 바로 잡히지 않는다'는 자가수정만 하는 집단에서 이형접합의 비율이 세대마다 절반이 되고 대립유전자 빈도는 그대로라는 출처의 계산(inbreeding.tex:146–166)과 같은 계산이다."
  - ref: coop-population-genetics
    loc: "Hardy–Weinberg proportions 소절 (Chapters/chapter-01.tex:207–242)"
    checked: original
    note: "대립유전자가 둘일 때 배우자 둘을 독립으로 뽑는 것으로 세 유전자형의 빈도 p^2, 2pq, q^2 을 얻는다. (1)의 모형은 부모를 고르고 그 부모의 대립유전자를 고르는 데까지 나누어 적은 것이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
[[matrix|행렬]]의 성분은 $x_{i,j}$처럼 쓰고, 합 $\sum_{i=1}^{n}$은 [[finite-sum-of-reals|실수의 유한 합]]이다. $n$은 자연수이고, $\operatorname{Mix}_n$은 [[matrix-game|행렬 게임과 혼합 전략]]의 것, 곧 성분이 모두 $0$ 이상이고 합이 $1$인 $p \in \mathbb{R}^n$ 전체의 집합이다.

**대립유전자와 유전자형.** 유전자의 한 자리에 올 수 있는 서로 다른 꼴을 **대립유전자**(allele)라 한다. 대립유전자가 $n$가지라 하고 $1, \dots, n$으로 번호를 붙인다. 개체마다 이 자리를 두 벌 갖는 집단을 **이배체**(diploid), 한 벌만 갖는 집단을 **반수체**(haploid)라 한다. 이배체 개체가 가진 대립유전자의 순서쌍 $(i, j)$를 그 개체의 **유전자형**(genotype)이라 한다. $i = j$이면 **동형접합**(homozygous), $i \ne j$이면 **이형접합**(heterozygous)이라 한다.

**빈도.** $n \times n$ 행렬 $X = (x_{i,j})$가 모든 $i$, $j$에서 $x_{i,j} \ge 0$이고 $x_{i,j} = x_{j,i}$이며 모든 성분의 합이 $1$일 때 $X$를 **유전자형 빈도**(genotype frequencies)라 하고, 그 전체의 집합을 $\mathcal{X}_n$으로 쓴다. $x_{i,j}$는 유전자형이 $(i, j)$인 개체의 비율이다. 순서를 가리지 않으면 $i \ne j$인 두 대립유전자를 하나씩 가진 개체의 비율은 $x_{i,j} + x_{j,i} = 2x_{i,j}$이다. $X \in \mathcal{X}_n$의 **대립유전자 빈도**(allele frequencies) $p \in \mathbb{R}^n$을
$$
p_i = \sum_{j=1}^{n} x_{i,j}
$$
로 정한다.

**무작위 교배.** $X \in \mathcal{X}_n$의 대립유전자 빈도가 $p$일 때, $(i, j)$ 성분이 $p_ip_j$인 $n \times n$ 행렬을 $R(X)$로 쓴다. $R(X)$를 $X$에서 **무작위 교배**(random mating)로 얻은 유전자형 빈도라 한다.

$X \in \mathcal{X}_n$이고 그 대립유전자 빈도가 $p$라 하자.

1. (부모를 고르는 모형) $\Lambda = \{1, \dots, n\} \times \{1, \dots, n\} \times \{1, 2\}$라 하고, $\lambda = (i, j, c) \in \Lambda$에 대하여 $\ell(\lambda) = \frac12 x_{i,j}$라 하자. 또 $c = 1$이면 $\alpha(\lambda) = i$, $c = 2$이면 $\alpha(\lambda) = j$라 하자. $\Lambda \times \Lambda$는 $m(\lambda, \lambda') = \ell(\lambda)\,\ell(\lambda')$을 확률 질량 함수로 하는 [[discrete-probability-space|이산 확률공간]]이다. 그 확률을 $P$라 하면 모든 $a$, $b \in \{1, \dots, n\}$에서
   $$
   \begin{aligned}
   &P\bigl(\{(\lambda, \lambda') : \alpha(\lambda) = a,\ \alpha(\lambda') = b\}\bigr) \\
   &\quad = p_a\,p_b
   \end{aligned}
   $$
   이다.
2. (한 번이면 된다) $p \in \operatorname{Mix}_n$이고 $R(X) \in \mathcal{X}_n$이며, $R(X)$의 대립유전자 빈도도 $p$이다. $R : \mathcal{X}_n \to \mathcal{X}_n$의 [[iterates-of-a-map|반복]] $R^t$은 모든 자연수 $t$에서 $R^t(X) = R(X)$를 만족한다.
3. (변하지 않는 빈도) 다음 넷은 서로 동치이다.
   - (가) $R(X) = X$이다.
   - (나) 모든 $i$, $j$에서 $x_{i,j} = u_iu_j$인 $u \in \mathbb{R}^n$이 있다.
   - (다) 모든 $i$, $j$, $k$, $l$에서 $x_{i,j}\,x_{k,l} = x_{i,l}\,x_{k,j}$이다.
   - (라) $X$의 [[rank-of-a-matrix|계수]]는 $1$이다.

   이런 $X$가 **하디–바인베르크 비율**(Hardy–Weinberg proportions)을 이룬다고 한다. $n = 2$이면 이것은 $x_{1,1}x_{2,2} = x_{1,2}^2$인 것과 동치이다.
4. (이형접합도) $h(p) = 1 - \sum_{i=1}^{n} p_i^2$을 $p$의 **이형접합도**(heterozygosity)라 한다. $h(p)$는 $R(X)$에서 이형접합인 개체의 비율, 곧 $i \ne j$인 성분 $p_ip_j$의 합이다. 또
   $$
   0 \le h(p) \le 1 - \frac1n
   $$
   이다. 왼쪽 등호는 정확히 어떤 $k$에서 $p_k = 1$일 때, 오른쪽 등호는 정확히 모든 $i$에서 $p_i = \frac1n$일 때 성립한다.
:::

:::english
The entries of a matrix are written $x_{i,j}$, and $\sum_{i=1}^{n}$ is a finite sum of real numbers. Let $n$ be a natural number. The set $\operatorname{Mix}_n$ is that of the entry on matrix games and mixed strategies, that is, the set of all $p \in \mathbb{R}^n$ whose components are all at least $0$ and sum to $1$.

**Alleles and genotypes.** The different forms that can occupy one site of a gene are called **alleles**. Suppose there are $n$ alleles, numbered $1, \dots, n$. A population in which each individual carries two copies of the site is called **diploid**, and one in which each individual carries only one copy is called **haploid**. The ordered pair $(i, j)$ of alleles carried by a diploid individual is its **genotype**. It is called **homozygous** if $i = j$ and **heterozygous** if $i \ne j$.

**Frequencies.** An $n \times n$ matrix $X = (x_{i,j})$ is called a matrix of **genotype frequencies** if $x_{i,j} \ge 0$ and $x_{i,j} = x_{j,i}$ for all $i$, $j$ and the sum of all entries is $1$; the set of all of these is written $\mathcal{X}_n$. The number $x_{i,j}$ is the proportion of individuals with genotype $(i, j)$. If order is ignored, the proportion of individuals carrying one copy each of two alleles $i \ne j$ is $x_{i,j} + x_{j,i} = 2x_{i,j}$. The **allele frequencies** $p \in \mathbb{R}^n$ of $X \in \mathcal{X}_n$ are defined by
$$
p_i = \sum_{j=1}^{n} x_{i,j}.
$$

**Random mating.** If $X \in \mathcal{X}_n$ has allele frequencies $p$, we write $R(X)$ for the $n \times n$ matrix whose $(i, j)$ entry is $p_ip_j$. We call $R(X)$ the genotype frequencies obtained from $X$ by **random mating**.

Let $X \in \mathcal{X}_n$ have allele frequencies $p$.

1. (Model of choosing parents) Let $\Lambda = \{1, \dots, n\} \times \{1, \dots, n\} \times \{1, 2\}$, and for $\lambda = (i, j, c) \in \Lambda$ let $\ell(\lambda) = \frac12 x_{i,j}$. Also let $\alpha(\lambda) = i$ if $c = 1$ and $\alpha(\lambda) = j$ if $c = 2$. Then $\Lambda \times \Lambda$ is a discrete probability space with probability mass function $m(\lambda, \lambda') = \ell(\lambda)\,\ell(\lambda')$. If $P$ is its probability, then for all $a$, $b \in \{1, \dots, n\}$
   $$
   \begin{aligned}
   &P\bigl(\{(\lambda, \lambda') : \alpha(\lambda) = a,\ \alpha(\lambda') = b\}\bigr) \\
   &\quad = p_a\,p_b.
   \end{aligned}
   $$
2. (Once is enough) We have $p \in \operatorname{Mix}_n$ and $R(X) \in \mathcal{X}_n$, and the allele frequencies of $R(X)$ are again $p$. The iterates $R^t$ of $R : \mathcal{X}_n \to \mathcal{X}_n$ satisfy $R^t(X) = R(X)$ for every natural number $t$.
3. (Frequencies that do not change) The following four statements are equivalent.
   - (a) $R(X) = X$.
   - (b) There is $u \in \mathbb{R}^n$ with $x_{i,j} = u_iu_j$ for all $i$, $j$.
   - (c) $x_{i,j}\,x_{k,l} = x_{i,l}\,x_{k,j}$ for all $i$, $j$, $k$, $l$.
   - (d) The rank of $X$ is $1$.

   Such an $X$ is said to be in **Hardy–Weinberg proportions**. For $n = 2$ this is equivalent to $x_{1,1}x_{2,2} = x_{1,2}^2$.
4. (Heterozygosity) The number $h(p) = 1 - \sum_{i=1}^{n} p_i^2$ is called the **heterozygosity** of $p$. It is the proportion of heterozygous individuals in $R(X)$, that is, the sum of the entries $p_ip_j$ with $i \ne j$. Moreover
   $$
   0 \le h(p) \le 1 - \frac1n.
   $$
   Equality holds on the left exactly when $p_k = 1$ for some $k$, and on the right exactly when $p_i = \frac1n$ for every $i$.
:::

## 직관

한 자리에 올 수 있는 꼴이 두 가지이고 개체마다 그 자리를 두 벌 갖는다고 합시다. 유전자형을 모두 적으려면 수가 여럿 필요합니다. 그런데 다음 세대를 만드는 방법이 "집단에서 대립유전자를 하나 뽑고, 그와 상관없이 하나를 더 뽑는다"라면 필요한 것은 대립유전자의 비율뿐입니다. 두 번 독립으로 뽑으니 확률이 곱이 됩니다.

부모를 거치면 이야기가 복잡해 보입니다. 부모 한 명을 고르고, 그 부모가 가진 두 벌 가운데 하나를 고릅니다. 하지만 두 단계를 합치면 집단에 있는 모든 벌 가운데 하나를 고르게 뽑는 것과 같습니다. (1)이 그 계산입니다.

한 번 섞으면 대립유전자의 비율은 그대로이고, 다음 세대의 유전자형은 그 비율만으로 정해집니다. 그러니 두 번째부터는 바뀔 것이 없습니다. 어떤 유전자형에서 시작했든 한 세대 만에 제자리를 잡습니다. 덕분에 행렬 $X$ 대신 벡터 $p$ 하나만 따라가면 됩니다.

이 결론에는 조건이 많습니다. 부모를 대립유전자와 상관없이 고르고, 두 벌 가운데 하나를 똑같은 확률로 전하며, 전하는 동안 꼴이 바뀌지 않고, 모든 개체가 똑같이 살아남아야 합니다. 집단이 아주 커서 비율을 확률로 바꾸어 읽을 수 있다는 것도 들어 있습니다. 여기서는 그 조건들을 $R$의 정의에 담았고, 정리는 $R$에 대한 계산만 말합니다. 실제 집단이 이 비율을 따르는지는 이 정리가 답할 물음이 아닙니다.

## 증명

:::idea
(1)은 한 부모가 대립유전자 $a$를 전할 확률이 $p_a$라는 것을 먼저 계산하고 두 부모의 확률을 곱한다. 대칭 $x_{i,j} = x_{j,i}$가 이때 쓰인다. (2)와 (3)은 곱 $p_ip_j$를 한 첨자에 대해 더하면 $p_i$가 남는다는 것에서 나온다. (4)는 $\sum (p_i - \frac1n)^2 \ge 0$을 전개한 것이다.
:::

:::hint
한 부모에서 $\alpha(\lambda) = a$인 경우는 첫째 벌이 $a$이고 그것을 고른 경우와, 둘째 벌이 $a$이고 그것을 고른 경우로 나뉜다.
:::

:::hint
(3)의 (다)에서 (가)로 갈 때는 등식의 양변을 $k$와 $l$에 대해 더해 본다.
:::

:::proof
첨자의 범위는 모두 $\{1, \dots, n\}$이고, 이중 합의 순서는 바꿀 수 있다([[sum-over-a-finite-set|유한집합 위의 합]]의 (7)). $x_{i,j} = x_{j,i}$이므로
$$
\sum_{i} x_{i,j} = \sum_{i} x_{j,i} = p_j
$$
이다. 이것을 $(\ast)$라 하자.

**(1)** $a$를 정하고 $E_a = \{\lambda \in \Lambda : \alpha(\lambda) = a\}$라 하자. $E_a$의 원소는 $(a, j, 1)$ 꼴이거나 $(i, a, 2)$ 꼴이고 두 꼴은 겹치지 않으므로, $(\ast)$에 의해
$$
\begin{aligned}
\sum_{\lambda \in E_a} \ell(\lambda) &= \frac12 \sum_{j} x_{a,j} + \frac12 \sum_{i} x_{i,a} \\
&= \frac12 p_a + \frac12 p_a = p_a
\end{aligned}
$$
이다. $\Lambda$는 서로소인 $E_1, \dots, E_n$의 합집합이므로 $\Lambda$ 위의 $\ell$의 합은 $\sum_a p_a$이고, 이것은 $X$의 모든 성분의 합 $1$이다. 두 합의 곱(유한집합 위의 합의 (8))에 의해 $\Lambda \times \Lambda$ 위의 $m$의 합은 $1 \cdot 1 = 1$이다. $m$의 값은 $0$ 이상이므로 [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 $\Lambda \times \Lambda$는 이산 확률공간이다. 문제의 사건은 $E_a \times E_b$이므로, 다시 두 합의 곱에 의해 그 확률은 $p_ap_b$이다.

**(2)** $p_i \ge 0$이고 $\sum_i p_i$는 $X$의 모든 성분의 합 $1$이므로 $p \in \operatorname{Mix}_n$이다. $p_ip_j \ge 0$이고 $p_ip_j = p_jp_i$이며, 모든 $i$에서
$$
\sum_{j} p_ip_j = p_i \sum_{j} p_j = p_i
$$
이다. 이 식을 $i$에 대해 더하면 $R(X)$의 모든 성분의 합은 $1$이다. 따라서 $R(X) \in \mathcal{X}_n$이고 그 대립유전자 빈도는 $p$이다. $R(R(X))$의 $(i, j)$ 성분은 $R(X)$의 대립유전자 빈도로 만든 $p_ip_j$이므로 $R(R(X)) = R(X)$이다. $t$에 대한 귀납법으로 모든 자연수 $t$에서 $R^t(X) = R(X)$이다.

**(3)** (가)이면 $u = p$로 (나)가 성립한다. (나)이면 (다)의 양변은 모두 $u_iu_ju_ku_l$이다. (다)이면 양변을 $k$와 $l$에 대해 더한다. 왼쪽은 $x_{i,j} \cdot 1$이고, 오른쪽은 $(\ast)$에 의해
$$
\begin{aligned}
\sum_{k}\sum_{l} x_{i,l}\,x_{k,j} &= \Bigl(\sum_{l} x_{i,l}\Bigr)\Bigl(\sum_{k} x_{k,j}\Bigr) \\
&= p_i\,p_j
\end{aligned}
$$
이다. 따라서 (가)가 성립한다.

(나)이면 $X$의 $j$번째 열은 $u_ju$이므로 열공간은 $\operatorname{span}(u)$에 들어간다. $X$의 성분의 합은 $1$이므로 $X \ne O$이고 $u \ne 0$이다. $0$이 아닌 열 $u_ju$가 있으므로 열공간은 $\operatorname{span}(u)$이고, $u$ 하나가 그 기저이다. 곧 계수는 $1$이다. 거꾸로 계수가 $1$이면 열공간의 기저가 되는 벡터 $b$가 있고, 모든 $j$에서 $j$번째 열은 $c_jb$ 꼴이다. 곧 $x_{i,j} = b_ic_j$이고, (다)의 양변은 모두 $b_ib_kc_jc_l$이다.

$n = 2$라 하자. (다)에서 $i = j = 1$, $k = l = 2$로 두면 $x_{1,1}x_{2,2} = x_{1,2}x_{2,1} = x_{1,2}^2$이다. 거꾸로 이 등식이 성립한다고 하고 $\Delta = x_{1,1}x_{2,2} - x_{1,2}^2$이라 하자. $x_{1,1} + 2x_{1,2} + x_{2,2} = 1$이므로
$$
\begin{aligned}
x_{1,1} - p_1^2 &= x_{1,1}(x_{1,1} + 2x_{1,2} + x_{2,2}) \\
&\quad - (x_{1,1} + x_{1,2})^2 = \Delta
\end{aligned}
$$
이다. $\Delta = 0$이므로 $x_{1,1} = p_1^2$이다. 그러면 $x_{1,2} = p_1 - p_1^2 = p_1p_2$이고 $x_{2,2} = p_2 - x_{1,2} = p_2 - p_1p_2 = p_2^2$이다. 곧 (가)가 성립한다.

**(4)** $R(X)$의 모든 성분의 합은 $1$이고 대각성분의 합은 $\sum_i p_i^2$이므로, $i \ne j$인 성분의 합은 $h(p)$이다. $0 \le p_i \le 1$이고
$$
h(p) = \sum_{i} p_i(1 - p_i)
$$
의 항은 모두 $0$ 이상이다. 따라서 $h(p) \ge 0$이고, 등호는 정확히 모든 $p_i$가 $0$이거나 $1$일 때, 곧 합이 $1$이므로 정확히 한 $p_k$가 $1$일 때 성립한다. 또
$$
\begin{aligned}
\sum_{i} \Bigl(p_i - \frac1n\Bigr)^2 &= \sum_{i} p_i^2 - \frac2n + \frac1n \\
&= 1 - \frac1n - h(p)
\end{aligned}
$$
이다. 왼쪽은 $0$ 이상이고, $0$인 것은 정확히 모든 $p_i$가 $\frac1n$일 때이다.
:::

## 예시와 반례

:::example[절반은 1 만, 절반은 2 만 가진 집단]
만든 수로 계산해 봅시다. $n = 2$이고 $x_{1,1} = x_{2,2} = \frac12$, $x_{1,2} = x_{2,1} = 0$이라 합시다. 이형접합인 개체가 하나도 없습니다. 대립유전자 빈도는 $p = \left(\frac12, \frac12\right)$이므로 $R(X)$의 네 성분은 모두 $\frac14$입니다. 한 번의 무작위 교배로 이형접합의 비율이 $0$에서 $\frac12$이 되었고, 그 뒤로는 변하지 않습니다.

거꾸로 모든 개체가 이형접합이면 $x_{1,2} = x_{2,1} = \frac12$이고 역시 $p = \left(\frac12, \frac12\right)$입니다. 정반대의 두 집단이 한 세대 뒤에 같은 빈도가 됩니다.
:::

:::example[순서를 가리지 않는 표기로 옮기기]
$n = 2$이고 $x_{1,1} = \frac{9}{25}$, $x_{1,2} = x_{2,1} = \frac{6}{25}$, $x_{2,2} = \frac{4}{25}$라 합시다. $p = \left(\frac35, \frac25\right)$이고 $x_{1,1}x_{2,2} = \frac{36}{625} = x_{1,2}^2$이므로 하디–바인베르크 비율입니다. 순서를 가리지 않고 세면 세 유전자형의 비율은 $\frac{9}{25}$, $\frac{12}{25}$, $\frac{4}{25}$, 곧 $p_1^2$, $2p_1p_2$, $p_2^2$입니다. 이 표기에서는 가운데 수를 $y$라 할 때 판정이 $4x_{1,1}x_{2,2} = y^2$으로 바뀝니다.
:::

:::counterexample[대칭이 아니면 행의 합이 대립유전자의 비율이 아닐 수 있다]
$x_{1,2} = 1$이고 나머지 성분이 $0$인 $2 \times 2$ 행렬은 대칭이 아니므로 $\mathcal{X}_2$의 원소가 아닙니다. 행의 합으로 계산하면 $(1, 0)$이지만 실제로 이 집단에는 두 대립유전자가 반씩 있습니다. (1)의 모형에서 한 부모가 $1$을 전할 확률도 $\frac12$입니다. 대칭이면 행의 합을 대립유전자의 비율로 읽어도 됩니다.
:::

:::counterexample[부모를 끼리끼리 고르면 비율이 바로 잡히지 않는다]
$n = 2$이고 부모 둘을 늘 같은 유전자형에서 고른다고 합시다(순서는 가리지 않습니다). 같은 동형접합끼리는 그 동형접합만 낳고, 이형접합끼리는 자손의 절반만 이형접합입니다. 그래서 이형접합의 비율 $y$는 한 세대 뒤에 $\frac y2$가 됩니다. $y > 0$이면 비율이 세대마다 계속 바뀝니다. 대립유전자 빈도는 그대로여도 한 번이면 된다는 (2)의 마지막 결론은 깨집니다. 부모를 독립으로 고른다는 조건이 쓰인 자리입니다.
:::

## 확인 질문

:::check[대립유전자 빈도가 같은 두 집단은 유전자형 빈도도 같을까요?]
아닙니다. 첫째 예의 두 집단은 $p$가 같지만 $X$가 다릅니다. 다만 무작위 교배를 한 번 하고 나면 같아집니다. $R(X)$가 $p$만으로 정해지기 때문입니다.
:::

:::check[무작위 교배를 하면 이형접합의 비율은 늘기만 할까요?]
아닙니다. 모든 개체가 이형접합이던 집단에서는 비율이 $1$에서 $\frac12$로 줄어듭니다. (4)에 의해 무작위 교배 뒤의 비율은 아무리 커도 $1 - \frac1n$이므로, 그보다 컸다면 반드시 줄어듭니다.
:::
