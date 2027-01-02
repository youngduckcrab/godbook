---
title: 리틀스톤 차원
title_en: Littlestone Dimension
aliases: [부서지는 이진 나무, Ldim, shattered binary tree, mistake tree, Littlestone tree]
kind: definition
field: computer-science
msc: ["68Q32", "68T05"]
level: undergrad
summary: 앞의 답에 따라 다음 물음이 달라지는 이진 나무의 모든 가지를 가설류의 가설로 맞힐 수 있는 가장 큰 깊이를 정의한다. 한 점에서의 값으로 가설류를 둘로 나누어 이 수를 재귀로 셈하고, VC 차원 이상이며 가설의 수의 로그 이하임을 보인다. 문턱값의 가설류에서는 VC 차원이 일이어도 이 수가 무한할 수 있다.
requires: [online-classification-and-halving, supervised-learning-problem, vc-dimension, shattering-and-growth-function, maximum-of-finite-set, natural-logarithm, laws-of-logarithm, floor-function, mathematical-induction, number-of-functions, number-of-elements-is-unique]
sources:
  - ref: filmus-randomized-littlestone-dimension
    loc: "4 의 나무와 리틀스톤 차원의 정의 pp.15–16, 3.1 Combinatorial Characterizations p.11"
    checked: original
    note: "정의와 공집합의 값 −1 이 출처와 같다. 출처는 나무를 꼭짓점과 변으로 말하고 모든 가지가 실현될 때 부서진다고 한다. 여기서는 꼭짓점을 0 과 1 의 열로 적는다. (4)의 둘째 문장은 출처가 p.11 에서 두 경우 가운데 하나가 반드시 성립한다고 말하는 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$X$는 공집합이 아닌 집합이고, 가설류는 모두 $\{0, 1\}^X$의 부분집합이다. 열 $r$과 맞는 가설 전체의 집합 $\mathcal{H}[r]$는 [[online-classification-and-halving|온라인 분류와 반씩 줄이기]]의 것이고, $\operatorname{VCdim}$은 [[vc-dimension|VC 차원]]이다. 양수 $t$에 대하여 $\log_2 t = \ln t/\ln 2$이고, $\lfloor t \rfloor$는 [[floor-function|바닥 함수]]이다.

**나무.** $0$ 이상인 정수 $k$에 대하여 $\{0, 1\}^k$은 $0$과 $1$의 길이 $k$인 열 전체의 집합이고, $\{0, 1\}^0$의 원소는 빈 열 하나이다. $D$가 $0$ 이상인 정수일 때, 길이가 $D$보다 작은 $0$과 $1$의 열 $v$마다 점 $x_v \in X$를 정한 것을 $X$ 위의 깊이 $D$인 **이진 나무**(binary tree)라 한다. 같은 점이 여러 번 나와도 된다. 깊이 $0$인 이진 나무는 점이 없는 것 하나이다. $y = (y_1, \dots, y_D) \in \{0, 1\}^D$이고 $0 \le k \le D$이면 처음 $k$개로 된 열 $(y_1, \dots, y_k)$를 $y|_k$로 쓴다.

**부서지는 나무.** $\mathcal{H}$가 가설류일 때, 모든 $y \in \{0, 1\}^D$마다 $1 \le t \le D$인 모든 $t$에서
$$
h(x_{y|_{t-1}}) = y_t
$$
인 $h \in \mathcal{H}$가 있으면, 깊이 $D$인 이진 나무가 $\mathcal{H}$로 **부서진다**(shattered)고 한다. 깊이 $0$인 이진 나무가 $\mathcal{H}$로 부서지는 것은 정확히 $\mathcal{H} \ne \emptyset$일 때이다.

**리틀스톤 차원.** $\mathcal{H}$로 부서지는 깊이 $D$인 이진 나무가 있는 $D$ 전체의 집합을 $N$이라 하자. $N = \emptyset$이면 $-1$을, $N$에 최대 원소가 있으면 그것을, $N$이 공집합이 아니고 최대 원소가 없으면 $\infty$를 $\mathcal{H}$의 **리틀스톤 차원**(Littlestone dimension)이라 하고 $\operatorname{Ldim} \mathcal{H}$로 쓴다. 모든 정수 $n$에서 $n < \infty$로 약속한다. $\operatorname{Ldim} \mathcal{H} = -1$인 것은 정확히 $\mathcal{H} = \emptyset$일 때이다.

$x \in X$와 $y \in \{0, 1\}$에 대하여 $\mathcal{H}_{x \to y} = \{h \in \mathcal{H} : h(x) = y\}$로 쓴다. 다음이 성립한다. $\mathcal{G}$, $\mathcal{H}$는 가설류이고 $D$는 $0$ 이상인 정수이다.

1. (깊이를 줄이기) $\operatorname{Ldim} \mathcal{H} \ge D$인 것은 정확히 $\mathcal{H}$로 부서지는 깊이 $D$인 이진 나무가 있을 때이다.
2. (포함과 한 점) $\mathcal{G} \subseteq \mathcal{H}$이면 $\operatorname{Ldim} \mathcal{G} \le \operatorname{Ldim} \mathcal{H}$이다. $\operatorname{Ldim} \mathcal{H} = 0$인 것은 정확히 $|\mathcal{H}| = 1$일 때이다.
3. (한 점으로 나누기) $\operatorname{Ldim} \mathcal{H} \ge D + 1$인 것은 정확히, $\operatorname{Ldim} \mathcal{H}_{x \to 0} \ge D$이고 $\operatorname{Ldim} \mathcal{H}_{x \to 1} \ge D$인 $x \in X$가 있을 때이다.
4. (줄어드는 쪽) $0 \le \operatorname{Ldim} \mathcal{H} < \infty$이고 $x \in X$이면 $\operatorname{Ldim} \mathcal{H}_{x \to 0}$과 $\operatorname{Ldim} \mathcal{H}_{x \to 1}$은 모두 $\operatorname{Ldim} \mathcal{H}$ 이하이고, 둘 가운데 적어도 하나는 $\operatorname{Ldim} \mathcal{H}$보다 작다.
5. (다른 수와의 비교) $\mathcal{H} \ne \emptyset$이면 $\operatorname{VCdim} \mathcal{H} \le \operatorname{Ldim} \mathcal{H}$이다. $\mathcal{H}$가 공집합이 아닌 유한집합이면 $\operatorname{Ldim} \mathcal{H} \le \log_2 |\mathcal{H}|$이다.
6. (문턱값) 자연수 $k$에 대하여 $\theta_k$를 $x \ge k$이면 $1$, $x < k$이면 $0$인 함수라 하자.
   - (i) $N$이 자연수이고 $X = \{1, \dots, N\}$, $\mathcal{H} = \{\theta_1, \dots, \theta_{N+1}\}$이면 $\operatorname{Ldim} \mathcal{H} = \lfloor \log_2(N + 1) \rfloor$이다.
   - (ii) $X = \mathbb{N}$이고 $\mathcal{H} = \{\theta_k : k \in \mathbb{N}\}$이면 $\operatorname{VCdim} \mathcal{H} = 1$이고 $\operatorname{Ldim} \mathcal{H} = \infty$이다.
:::

:::english
Let $X$ be a nonempty set; all hypothesis classes are subsets of $\{0, 1\}^X$. Sequences $r$ and the sets $\mathcal{H}[r]$ of consistent hypotheses are those of the entry on online classification, and $\operatorname{VCdim}$ is the VC dimension. For $t > 0$ put $\log_2 t = \ln t/\ln 2$, and let $\lfloor t \rfloor$ be the floor.

**Trees.** For an integer $k \ge 0$, $\{0, 1\}^k$ is the set of sequences of length $k$ of zeros and ones; the only element of $\{0, 1\}^0$ is the empty sequence. For an integer $D \ge 0$, a *binary tree* of depth $D$ on $X$ is a choice of a point $x_v \in X$ for every sequence $v$ of zeros and ones of length less than $D$. The same point may occur more than once. There is one binary tree of depth $0$, with no points. For $y = (y_1, \dots, y_D) \in \{0, 1\}^D$ and $0 \le k \le D$ write $y|_k$ for the sequence $(y_1, \dots, y_k)$ of the first $k$ terms.

**Shattered trees.** A binary tree of depth $D$ is *shattered* by a hypothesis class $\mathcal{H}$ if for every $y \in \{0, 1\}^D$ there is an $h \in \mathcal{H}$ with
$$
h(x_{y|_{t-1}}) = y_t
$$
for every $t$ with $1 \le t \le D$. The binary tree of depth $0$ is shattered by $\mathcal{H}$ if and only if $\mathcal{H} \ne \emptyset$.

**Littlestone dimension.** Let $N$ be the set of all $D$ for which there is a binary tree of depth $D$ shattered by $\mathcal{H}$. The *Littlestone dimension* $\operatorname{Ldim} \mathcal{H}$ is $-1$ if $N = \emptyset$, the largest element of $N$ if there is one, and $\infty$ if $N$ is nonempty without a largest element. We agree that $n < \infty$ for every integer $n$. We have $\operatorname{Ldim} \mathcal{H} = -1$ if and only if $\mathcal{H} = \emptyset$.

For $x \in X$ and $y \in \{0, 1\}$ write $\mathcal{H}_{x \to y} = \{h \in \mathcal{H} : h(x) = y\}$. The following hold for hypothesis classes $\mathcal{G}$, $\mathcal{H}$ and an integer $D \ge 0$.

1. (Smaller depths) $\operatorname{Ldim} \mathcal{H} \ge D$ if and only if there is a binary tree of depth $D$ shattered by $\mathcal{H}$.
2. (Inclusion and single hypotheses) If $\mathcal{G} \subseteq \mathcal{H}$, then $\operatorname{Ldim} \mathcal{G} \le \operatorname{Ldim} \mathcal{H}$. We have $\operatorname{Ldim} \mathcal{H} = 0$ if and only if $|\mathcal{H}| = 1$.
3. (Splitting at a point) $\operatorname{Ldim} \mathcal{H} \ge D + 1$ if and only if there is an $x \in X$ with $\operatorname{Ldim} \mathcal{H}_{x \to 0} \ge D$ and $\operatorname{Ldim} \mathcal{H}_{x \to 1} \ge D$.
4. (The side that drops) If $0 \le \operatorname{Ldim} \mathcal{H} < \infty$ and $x \in X$, then $\operatorname{Ldim} \mathcal{H}_{x \to 0}$ and $\operatorname{Ldim} \mathcal{H}_{x \to 1}$ are both at most $\operatorname{Ldim} \mathcal{H}$, and at least one of them is smaller than $\operatorname{Ldim} \mathcal{H}$.
5. (Comparison) If $\mathcal{H} \ne \emptyset$, then $\operatorname{VCdim} \mathcal{H} \le \operatorname{Ldim} \mathcal{H}$. If $\mathcal{H}$ is finite and nonempty, then $\operatorname{Ldim} \mathcal{H} \le \log_2 |\mathcal{H}|$.
6. (Thresholds) For a natural number $k$ let $\theta_k$ be the function with value $1$ for $x \ge k$ and $0$ for $x < k$.
   - (i) If $N$ is a natural number, $X = \{1, \dots, N\}$ and $\mathcal{H} = \{\theta_1, \dots, \theta_{N+1}\}$, then $\operatorname{Ldim} \mathcal{H} = \lfloor \log_2(N + 1) \rfloor$.
   - (ii) If $X = \mathbb{N}$ and $\mathcal{H} = \{\theta_k : k \in \mathbb{N}\}$, then $\operatorname{VCdim} \mathcal{H} = 1$ and $\operatorname{Ldim} \mathcal{H} = \infty$.
:::

## 직관

스무고개를 떠올려 봅시다. 다만 묻는 쪽이 심술궂습니다. 학습기가 어떤 점의 라벨을 맞히려 하면 늘 "틀렸습니다"라고 하고 다음 점을 내밉니다. 거짓말은 하지 않습니다. 그때까지 준 답을 모두 맞히는 가설이 언제나 하나는 남아 있어야 합니다. 묻는 쪽이 이 놀이를 몇 번이나 이어 갈 수 있을까요?

묻는 쪽의 계획을 그리면 이진 나무가 됩니다. 처음 낼 점이 뿌리이고, 정답이 $0$이었을 때 낼 점과 $1$이었을 때 낼 점이 그 아래에 달립니다. 어느 길로 내려가도 그 길의 답을 모두 맞히는 가설이 있으면 나무가 부서진다고 합니다. 부서지는 나무의 가장 큰 깊이가 리틀스톤 차원입니다.

VC 차원과 견주어 봅시다. VC 차원에서는 점을 미리 모두 늘어놓고 라벨만 바꿉니다. 리틀스톤 차원에서는 앞의 답을 보고 다음 점을 고를 수 있습니다. 묻는 쪽이 더 자유로우므로 수가 더 커집니다. 문턱값의 가설류가 그 차이를 잘 보여 줍니다. 점 두 개에 라벨 $1, 0$을 차례로 붙일 수 없어 VC 차원은 $1$이지만, 남은 구간의 한가운데를 계속 물으면 이분 탐색이 되어 깊이가 얼마든지 커집니다.

## 성질의 증명

:::proof
**(1).** $\operatorname{Ldim} \mathcal{H} \ge D$이면 $D' \ge D$인 $D' \in N$이 있다($\operatorname{Ldim} \mathcal{H} = \infty$이면 $N$에 최대 원소가 없으므로 그렇다). 부서지는 깊이 $D'$인 나무에서 길이가 $D$보다 작은 $v$의 점만 남기자. $y \in \{0, 1\}^D$의 뒤에 $0$을 $D' - D$개 붙인 열에 대한 $h$가 $y$의 조건도 만족하므로, 남은 나무는 부서진다. 거꾸로 깊이 $D$인 나무가 부서지면 $D \in N$이고 $\operatorname{Ldim} \mathcal{H} \ge D$이다.

**(2).** $\mathcal{G}$로 부서지는 나무는 $\mathcal{H}$로도 부서지므로 첫 문장이 성립한다. $\mathcal{H}$에 서로 다른 $h$, $h'$이 있으면 $h(x) \ne h'(x)$인 $x$를 $x_v$($v$는 빈 열)로 둔 깊이 $1$인 나무가 부서지고 $\operatorname{Ldim} \mathcal{H} \ge 1$이다. $\mathcal{H} = \{h\}$이면 깊이 $1$인 나무에서 $y_1 = 0$과 $y_1 = 1$의 두 조건을 $h$가 모두 만족할 수 없으므로, (1)에 의해 $\operatorname{Ldim} \mathcal{H} = 0$이다.

**(3).** 깊이 $D + 1$인 나무 $(x_v)$가 $\mathcal{H}$로 부서진다고 하고 빈 열의 점을 $x$라 하자. $b \in \{0, 1\}$에 대하여 $v$의 앞에 $b$를 붙인 열을 $bv$라 하면, $v$마다 점 $x_{bv}$를 정한 깊이 $D$인 나무가 있다. $y \in \{0, 1\}^D$이면 $by$에 대한 $h \in \mathcal{H}$는 $h(x) = b$이므로 $\mathcal{H}_{x \to b}$에 들고, 나머지 조건은 새 나무에서 $y$의 조건이다. 따라서 새 나무는 $\mathcal{H}_{x \to b}$로 부서진다. 거꾸로 $b = 0, 1$마다 $\mathcal{H}_{x \to b}$로 부서지는 깊이 $D$인 나무 $(x^b_v)$가 있으면, 빈 열에 $x$를, $bv$에 $x^b_v$를 정한 깊이 $D + 1$인 나무는 $\mathcal{H}$로 부서진다. 이제 (1)을 쓴다.

**(4).** 이하인 것은 (2)이다. $D = \operatorname{Ldim} \mathcal{H}$라 할 때 둘 다 $D$ 이상이면 (3)에 의해 $\operatorname{Ldim} \mathcal{H} \ge D + 1$이 되어 모순이다.

**(5).** $d$가 $0$ 이상인 정수이고 $\operatorname{VCdim} \mathcal{H} \ge d$라 하자. VC 차원의 (1)의 (i)에 의해 $\mathcal{H}$가 부수는 서로 다른 점 $a_1, \dots, a_d$가 있다. 길이가 $k < d$인 모든 $v$에 $x_v = a_{k+1}$을 정하자. $y \in \{0, 1\}^d$이면 $h(a_t) = y_t$($1 \le t \le d$)인 $h \in \mathcal{H}$가 있으므로 이 나무는 부서진다. 따라서 $\operatorname{Ldim} \mathcal{H} \ge d$이다.

$\mathcal{H}$가 유한하고 깊이 $D$인 나무가 부서진다고 하자. $y \ne y'$이 $\{0, 1\}^D$의 원소이고 $h$, $h'$이 각각의 조건을 만족하면, $y_t \ne y'_t$인 가장 작은 $t$에서 $y|_{t-1} = y'|_{t-1}$이므로 같은 점에서 $h$와 $h'$의 값이 다르다. 따라서 조건을 만족하는 가설의 집합들은 $y$마다 공집합이 아니고 서로소이며, $2^D \le |\mathcal{H}|$이다. 로그를 취한다.

**(6)의 (i).** $|\mathcal{H}| = N + 1$이므로 (5)와 바닥 함수의 (1)에 의해 $\operatorname{Ldim} \mathcal{H} \le \lfloor \log_2(N + 1) \rfloor$이다. 이제 $D$에 대한 귀납법으로, $2^D \le N + 1$이면 $\{1, \dots, N\}$ 위의 깊이 $D$인 나무가 $\{\theta_1, \dots, \theta_{N+1}\}$로 부서진다는 것을 보인다. $D = 0$이면 가설류가 공집합이 아니라 성립한다. $D$에서 성립하고 $2^{D+1} \le N + 1$이라 하자. $q = 2^D$라 하고 $x = q$로 둔다. $D \ge 1$이면 귀납 가정을 $N$ 대신 $q - 1$에 쓸 수 있으므로, $\{1, \dots, q - 1\}$ 위의 깊이 $D$인 나무 $(x_v)$가 $\theta_1, \dots, \theta_q$로 부서진다.

- $k \le q$이면 $\theta_k(q) = 1$이므로 $\theta_1, \dots, \theta_q \in \mathcal{H}_{x \to 1}$이고, $(x_v)$는 $\mathcal{H}_{x \to 1}$로 부서진다.
- $1 \le k \le q$이면 $q + k \le 2q \le N + 1$이고 $\theta_{q+k}(q) = 0$이므로 $\theta_{q+k} \in \mathcal{H}_{x \to 0}$이다. $1 \le j \le q - 1$이면 $\theta_{q+k}(q + j) = \theta_k(j)$이고 $q + j \le N$이므로, $(q + x_v)$는 $\mathcal{H}_{x \to 0}$으로 부서진다.

(3)의 증명의 뒷부분처럼 둘을 이어 붙이면 깊이 $D + 1$인 나무가 부서진다. $D = 0$이면 $q = 1$이고 $\theta_1 \in \mathcal{H}_{x \to 1}$, $\theta_2 \in \mathcal{H}_{x \to 0}$이므로 점 $1$ 하나로 된 깊이 $1$인 나무가 부서진다. 끝으로 $D = \lfloor \log_2(N + 1) \rfloor$이면 $2^D \le N + 1$이므로 $\operatorname{Ldim} \mathcal{H} \ge D$이다.

**(6)의 (ii).** $\theta_1(1) = 1$, $\theta_2(1) = 0$이므로 $\mathcal{H}$는 $\{1\}$을 부순다. $p < q$이면 $\theta_k(p) = 1$일 때 $k \le p < q$라 $\theta_k(q) = 1$이므로, $p$에서 $1$이고 $q$에서 $0$인 가설이 없고 $\{p, q\}$는 부서지지 않는다. VC 차원의 (1)의 (iii)에 의해 $\operatorname{VCdim} \mathcal{H} = 1$이다. 자연수 $D$에 대하여 $N = 2^D$로 두면, (i)의 증명에서 얻은 $\{1, \dots, N\}$ 위의 깊이 $D$인 나무는 $\mathbb{N}$ 위의 나무로 보아도 $\mathcal{H}$로 부서진다. 따라서 모든 $D$에서 $\operatorname{Ldim} \mathcal{H} \ge D$이다.
:::

## 예시와 반례

:::example[세 점 위의 문턱값]
$X = \{1, 2, 3\}$이고 $\mathcal{H} = \{\theta_1, \theta_2, \theta_3, \theta_4\}$라 합시다. 먼저 $2$를 묻습니다. 답이 $1$이면 $1$을, 답이 $0$이면 $3$을 묻습니다. 네 갈래의 답 $(1, 1)$, $(1, 0)$, $(0, 1)$, $(0, 0)$을 차례로 $\theta_1, \theta_2, \theta_3, \theta_4$가 맞힙니다. 깊이 $2$인 나무가 부서졌고 $\log_2 4 = 2$이므로 리틀스톤 차원은 $2$입니다. VC 차원은 $1$입니다.
:::

:::example[한 점에서만 1인 가설]
$X$가 무한집합이고 $\mathcal{H}$가 한 점에서만 $1$인 함수 전체이면, $\mathcal{H}$는 무한하지만 $\operatorname{Ldim} \mathcal{H} = 1$입니다. 어느 $x$에서도 $\mathcal{H}_{x \to 1}$은 원소가 하나뿐이라 리틀스톤 차원이 $0$이고, (3)에 의해 $\operatorname{Ldim} \mathcal{H} \ge 2$일 수 없습니다. 가설이 둘 이상이므로 $0$도 아닙니다.
:::

:::example[모든 함수]
$X$가 원소를 $d$개 갖고 $\mathcal{H} = \{0, 1\}^X$이면 $\operatorname{VCdim} \mathcal{H} = d$이고 $\log_2 |\mathcal{H}| = d$이므로, (5)에 의해 리틀스톤 차원도 $d$입니다.
:::

:::counterexample[가지 하나가 막힌 나무]
$X = \{1, 2\}$이고 $\mathcal{H} = \{\theta_1, \theta_2, \theta_3\}$이라 합시다. 먼저 $1$을 묻고 답이 무엇이든 $2$를 묻는 나무에서, 답 $(0, 1)$은 $\theta_2$가, $(0, 0)$은 $\theta_3$이, $(1, 1)$은 $\theta_1$이 맞히지만 $(1, 0)$을 맞히는 가설은 없습니다. 가지 셋이 실현되어도 하나가 막히면 나무는 부서지지 않습니다. 실제로 $\log_2 3 < 2$이므로 깊이 $2$인 나무는 어느 것도 부서지지 않습니다.
:::

## 확인 질문

:::check[공집합의 값을 왜 $-1$로 정합니까?]
(3)과 (4)가 예외 없이 성립하기 때문입니다. 가설이 하나뿐이면 어느 점에서든 한쪽은 공집합이고, 그쪽의 값 $-1$은 $0$보다 작습니다. 공집합의 값도 $0$으로 정하면 (4)가 거짓이 됩니다.
:::

:::check[부서지는 나무의 한 가지에서 같은 점이 두 번 나올 수 있습니까?]
없습니다. 같은 점이 두 번 나오면 그 둘에 다른 답을 주는 가지가 있고, 한 가설이 같은 점에서 두 값을 가질 수 없어 그 가지를 맞힐 수 없습니다. 서로 다른 가지에서는 같은 점이 나와도 됩니다.
:::
