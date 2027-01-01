---
title: 준종 방정식
title_en: The Quasispecies Equation
aliases: [준종 모형, 준종, 돌연변이–선택 방정식, 아이겐 모형, quasispecies, quasispecies model, mutation-selection equation, Eigen model]
kind: theorem
field: mathematical-biology
msc: ["92D15", "15B48", "37N25"]
level: undergrad
summary: 유형마다 적합도가 다르고 복제할 때 다른 유형이 생길 수도 있는 반수체 집단의 빈도를 비음행렬의 거듭제곱으로 푼다. 돌연변이 행렬이 원시 비음행렬이면 어떤 빈도에서 출발해도 하나의 빈도로 수렴하는데, 그것은 페론 벡터이고 그때의 평균 적합도는 페론 근이다. 페론 근의 범위도 구한다.
requires: [matrix, matrix-product, real-number-arithmetic, order-properties-of-reals, finite-sum-of-reals, linearity-and-order-of-finite-sums, sum-over-a-finite-set, maximum-of-finite-set, mathematical-induction, limit-of-sequence, matrix-vector-product, standard-inner-product, componentwise-order-on-rn, standard-basis, power-of-linear-map, matrix-game, iterates-of-a-map, stochastic-matrix, ergodic-and-regular-chains, spectral-radius, irreducible-nonnegative-matrix, perron-frobenius-theorem, comparison-of-perron-roots, powers-of-a-primitive-matrix, hardy-weinberg-law, selection-equation, mean-fitness-increases, mutation-equation, mutation-selection-balance]
proof: full
sources:
  - ref: bratus-replicator-systems
    loc: "1.5절, 식 (1.28)과 그 앞의 문단, p.22, Theorem 1.5.1 과 그 증명, p.24, 준종이라는 이름의 설명, p.25"
    checked: original
    note: "(1.28)이 이 항목의 식이고, 출처의 QW 가 이 항목의 B 이다. 출처의 q_ij 는 유형 j 가 유형 i 를 낳을 확률이므로 이 항목의 u_{j,i} 이다. Theorem 1.5.1 은 QW 가 원시일 때 성분이 모두 양수인 하나뿐인 평형점으로 모든 해가 가고 그때의 평균 적합도가 지배 고윳값이라는 것이며, 이 항목의 (4)가 그 이산시간 부분의 수렴이다. 출처의 말 가운데 평형점의 안정은 이 항목이 말하지 않는다. 출처의 정리는 연속시간 식 (1.29), (1.30)도 함께 말하지만 이 항목은 다루지 않는다. 출처는 1.6절에서 서열 공간의 모형을 이어 다루고, 이 항목은 그것도 다루지 않는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$\operatorname{Mix}_n$은 [[matrix-game|행렬 게임과 혼합 전략]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], 전이행렬은 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이다. 기약 비음행렬과 원시 비음행렬은 [[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]], 페론 근과 페론 벡터는 [[perron-frobenius-theorem|페론–프로베니우스 정리]]의 것이다. 반수체는 [[hardy-weinberg-law|하디–바인베르크 법칙]], 반수체 선택 방정식의 함수 $H_g$는 [[selection-equation|선택 방정식]], 돌연변이 행렬 $U$와 돌연변이 방정식의 함수 $M_U$는 [[mutation-equation|돌연변이 방정식]]의 것이다. 반복 $G^t$과 고정점은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이고, $\mathbb{R}^n$의 점의 수렴은 성분마다의 수렴이다. $x \in \mathbb{R}^n$에 대하여 $s(x) = x_1 + \cdots + x_n$으로 쓴다.

**준종 방정식.** 반수체 집단에 유형 $1, \dots, n$이 있고, $g \in \mathbb{R}^n$의 성분 $g_i > 0$이 유형 $i$의 적합도, 전이행렬 $U = (u_{i,j})$가 돌연변이 행렬이라 하자. $n \times n$ 행렬 $B$의 $(j, i)$ 성분을
$$
b_{j,i} = g_i\,u_{i,j}
$$
로 정한다. 유형 $i$가 남긴 몫 $g_i$ 가운데 $j$가 된 부분이다. $p \in \operatorname{Mix}_n$에서
$$
G(p) = \frac{1}{\langle g, p \rangle}\,Bp
$$
로 정하고, 지금의 빈도가 $p$일 때 한 세대 뒤의 빈도를 $G(p)$로 놓는 것을 **준종 방정식**(quasispecies equation)이라 한다. $\langle g, p \rangle$가 평균 적합도이다. 모든 $p \in \operatorname{Mix}_n$에서 $G(p) = M_U(H_g(p))$이다. 곧 선택 뒤에 돌연변이가 일어난다.

1. (빈도와 해) 모든 $x \in \mathbb{R}^n$에서 $s(Bx) = \langle g, x \rangle$이다. $p \in \operatorname{Mix}_n$이면 $G(p) \in \operatorname{Mix}_n$이고, $0$ 이상인 모든 정수 $t$에서 $s(B^tp) > 0$이며
   $$
   G^t(p) = \frac{1}{s(B^tp)}\,B^tp
   $$
   이다.
2. (두 특별한 경우) $U$가 단위행렬이면 $G = H_g$이다. $g$의 성분이 모두 같으면 $G = M_U$이다.
3. (고정점) $B$가 기약인 것은 정확히 $U$가 기약일 때이고, 원시인 것은 정확히 $U$가 원시일 때이다. $U$가 기약이라 하고, $B$의 페론 근을 $r$, 성분의 합이 $1$인 페론 벡터를 $v$라 하자. 그러면 $v$는 $\operatorname{Mix}_n$에서 $G$의 하나뿐인 고정점이고, $v > 0$이며 $\langle g, v \rangle = r$이다.
4. (수렴) $U$가 원시이면 모든 $p \in \operatorname{Mix}_n$에서 $t \to \infty$일 때
   $$
   \begin{aligned}
   G^t(p) &\to v, \\
   \langle g, G^t(p) \rangle &\to r
   \end{aligned}
   $$
   이다. $r$과 $v$는 (3)의 것이고 $p$에 기대지 않는다. 이 $v$를 **준종**(quasispecies)이라 한다.
5. (평균 적합도의 범위) $U$가 기약이고 $r$이 $B$의 페론 근이면
   $$
   \begin{aligned}
   &\max_{1 \le i \le n} g_i\,u_{i,i} \le r, \\
   &\min_{1 \le i \le n} g_i \le r \le \max_{1 \le i \le n} g_i
   \end{aligned}
   $$
   이다. 둘째 줄의 두 부등식은 $g$의 성분이 모두 같으면 등식이고, 그렇지 않으면 둘 다 등식이 아니다.
:::

:::english
The set $\operatorname{Mix}_n$ is that of the entry on matrix games and mixed strategies, $\langle \cdot, \cdot \rangle$ is the standard inner product, and transition matrices are as in the entry on probability vectors and transition matrices. Irreducible and primitive nonnegative matrices are as in the entry of that name, and the Perron root and Perron vectors are as in the Perron–Frobenius theorem. Haploid is as in the entry on the Hardy–Weinberg law, the function $H_g$ of the haploid selection equation is that of the entry on the selection equation, and the mutation matrix $U$ and the function $M_U$ of the mutation equation are those of the entry on the mutation equation. The iterates $G^t$ and fixed points are as in the entry on iterates and orbits of a map, and convergence of points of $\mathbb{R}^n$ is convergence in each component. For $x \in \mathbb{R}^n$ we write $s(x) = x_1 + \cdots + x_n$.

**The quasispecies equation.** Suppose a haploid population has types $1, \dots, n$, the component $g_i > 0$ of $g \in \mathbb{R}^n$ is the fitness of type $i$, and the transition matrix $U = (u_{i,j})$ is the mutation matrix. We define the $(j, i)$ entry of an $n \times n$ matrix $B$ by
$$
b_{j,i} = g_i\,u_{i,j}.
$$
It is the part of the share $g_i$ left by type $i$ that has become $j$. For $p \in \operatorname{Mix}_n$ define
$$
G(p) = \frac{1}{\langle g, p \rangle}\,Bp.
$$
Taking $G(p)$ as the frequencies one generation later when the present frequencies are $p$ is called the **quasispecies equation**. The number $\langle g, p \rangle$ is the mean fitness. For every $p \in \operatorname{Mix}_n$ we have $G(p) = M_U(H_g(p))$. That is, mutation takes place after selection.

1. (Frequencies and solution) For every $x \in \mathbb{R}^n$ we have $s(Bx) = \langle g, x \rangle$. If $p \in \operatorname{Mix}_n$, then $G(p) \in \operatorname{Mix}_n$, and for every integer $t \ge 0$ we have $s(B^tp) > 0$ and
   $$
   G^t(p) = \frac{1}{s(B^tp)}\,B^tp.
   $$
2. (Two special cases) If $U$ is the identity matrix, then $G = H_g$. If all components of $g$ are equal, then $G = M_U$.
3. (Fixed points) The matrix $B$ is irreducible exactly when $U$ is irreducible, and primitive exactly when $U$ is primitive. Let $U$ be irreducible, let $r$ be the Perron root of $B$, and let $v$ be the Perron vector whose components sum to $1$. Then $v$ is the only fixed point of $G$ in $\operatorname{Mix}_n$, and $v > 0$ and $\langle g, v \rangle = r$.
4. (Convergence) If $U$ is primitive, then for every $p \in \operatorname{Mix}_n$, as $t \to \infty$,
   $$
   \begin{aligned}
   G^t(p) &\to v, \\
   \langle g, G^t(p) \rangle &\to r.
   \end{aligned}
   $$
   Here $r$ and $v$ are those of (3) and do not depend on $p$. This $v$ is called the **quasispecies**.
5. (Range of the mean fitness) If $U$ is irreducible and $r$ is the Perron root of $B$, then
   $$
   \begin{aligned}
   &\max_{1 \le i \le n} g_i\,u_{i,i} \le r, \\
   &\min_{1 \le i \le n} g_i \le r \le \max_{1 \le i \le n} g_i.
   \end{aligned}
   $$
   The two inequalities in the second line are equalities if all components of $g$ are equal, and otherwise neither of them is an equality.
:::

## 직관

돌연변이가 없는 반수체 선택에서는 집단에 있던 유형 가운데 가장 나은 것만 남았습니다. 복제가 완벽하지 않으면 이야기가 달라집니다. 가장 나은 유형도 다른 유형을 계속 낳으면, 못한 유형들이 그 둘레에 남습니다. $U$가 원시일 때 오래 남는 것은 유형 하나가 아니라 비율이 정해진 여러 유형의 무리입니다. 이 무리를 준종이라 부릅니다.

식은 나누기 때문에 복잡해 보이지만, 나누기는 합을 $1$로 맞추는 일만 합니다. 매번 맞추지 말고 개체의 양을 그대로 따라가면 $x$가 $Bx$로 바뀌는 선형인 계산이 됩니다. 비율은 마지막에 한 번만 계산하면 됩니다. 나이로 나눈 집단에서 쓰던 방법과 같습니다.

그래서 답은 행렬의 거듭제곱이 이미 알고 있습니다. 원시 비음행렬을 되풀이해 곱하면 방향은 페론 벡터로, 한 걸음의 배율은 페론 근으로 갑니다. 여기서 한 걸음의 배율이 바로 평균 적합도입니다.

(5)의 첫 부등식은 이렇게 읽습니다. 유형 $i$가 자기와 똑같은 것을 남기는 몫이 $g_iu_{i,i}$이므로, 오랜 뒤에 집단이 한 세대마다 불어나는 배율 $r$은 적어도 그만큼입니다.

## 증명

:::idea
나누기를 마지막으로 미루어 $G^t(p)$를 $B^tp$로 적고, 비음행렬의 정리를 쓴다. $B$에서 양수인 자리는 $U^T$에서 양수인 자리와 같으므로 기약성과 원시성은 $U$에서 읽는다. $B$의 열의 합이 $g_i$인 것이 (1)과 (5)에 쓰인다.
:::

:::hint
$B$의 $i$번째 열의 합은 $g_i\sum_j u_{i,j} = g_i$이다.
:::

:::hint
$G(p) = p$를 $Bp = \langle g, p \rangle p$로 쓰면 $p$는 $0$ 이상인 고유벡터이다.
:::

:::proof
$g > 0$이고 $p \in \operatorname{Mix}_n$이면 $p_k > 0$인 $k$가 있으므로 $\langle g, p \rangle > 0$이고 $G(p)$가 정해진다. $G(p)$의 $j$번째 성분은
$$
\begin{aligned}
\frac{1}{\langle g, p \rangle}\sum_{i} g_i\,u_{i,j}\,p_i &= \sum_{i} H_g(p)_i\,u_{i,j} \\
&= M_U(H_g(p))_j
\end{aligned}
$$
이다.

**(1)** 합의 순서를 바꾸면
$$
\begin{aligned}
s(Bx) &= \sum_{j}\sum_{i} g_i\,u_{i,j}\,x_i \\
&= \sum_{i} g_ix_i \sum_{j} u_{i,j} = \langle g, x \rangle
\end{aligned}
$$
이다. $p \in \operatorname{Mix}_n$이면 $Bp \ge 0$이고 $s(Bp) = \langle g, p \rangle$이므로 $G(p) \in \operatorname{Mix}_n$이다.

$t$에 대한 귀납법을 쓴다. $t = 0$이면 $B^0p = p$이고 $s(p) = 1$이다. $t$에서 성립한다고 하고 $\sigma = s(B^tp) > 0$, $x = B^tp$라 하자. $G^t(p) = \sigma^{-1}x \in \operatorname{Mix}_n$이므로 $\langle g, x \rangle = \sigma\langle g, G^t(p) \rangle > 0$이고, 위의 식에 의해 $s(B^{t+1}p) = s(Bx) = \langle g, x \rangle > 0$이다. 따라서
$$
\begin{aligned}
G^{t+1}(p) &= \frac{\sigma^{-1}Bx}{\sigma^{-1}\langle g, x \rangle} \\
&= \frac{1}{s(B^{t+1}p)}\,B^{t+1}p
\end{aligned}
$$
이다.

**(2)** $U$가 단위행렬이면 $M_U$는 항등함수이므로 $G = H_g$이다. 모든 $g_i = c$이면 $\langle g, p \rangle = c$이므로 $H_g(p) = p$이고 $G = M_U$이다.

**(3)** $g_i > 0$이므로 $b_{j,i} > 0$인 것은 정확히 $U^T$의 $(j, i)$ 성분 $u_{i,j}$가 양수일 때이다. [[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]]의 (4)의 (iii)에 의해 $B$가 기약인 것과 $U^T$가 기약인 것은 같고, 원시인 것도 같다. 같은 항목의 (4)의 (ii)를 $U$와 $U^T$에 쓰면 $U^T$의 기약성과 원시성은 $U$의 것과 같다.

$U$가 기약이라 하자. $B$는 기약이므로 [[perron-frobenius-theorem|페론–프로베니우스 정리]]의 (1)과 (2)에 의해 $r$과 $v$가 있고 $v > 0$이며 $v \in \operatorname{Mix}_n$이다. (1)에 의해 $\langle g, v \rangle = s(Bv) = r\,s(v) = r$이므로 $G(v) = r^{-1}Bv = v$이다. 거꾸로 $p \in \operatorname{Mix}_n$이고 $G(p) = p$이면 $Bp = \langle g, p \rangle p$이고 $p \ge 0$, $p \ne 0$이므로, 같은 정리의 (4)에 의해 $p$는 페론 벡터이다. 합이 $1$인 페론 벡터는 하나뿐이므로 $p = v$이다.

**(4)** (3)에 의해 $B$는 원시이다. $p \ge 0$이고 $p \ne 0$이므로 [[powers-of-a-primitive-matrix|원시 비음행렬의 거듭제곱]]의 (3)의 (ii)에 의해 모든 $i$에서 $(B^tp)_i/s(B^tp)$는 $v_i/s(v) = v_i$로 수렴한다. (1)에 의해 이것이 $G^t(p)_i$이다. 또 (1)에 의해
$$
\langle g, G^t(p) \rangle = \frac{\langle g, B^tp \rangle}{s(B^tp)} = \frac{s(B^{t+1}p)}{s(B^tp)}
$$
이고, 원시 비음행렬의 거듭제곱의 (3)의 (ii)에 의해 이것은 $r$로 수렴한다.

**(5)** $B$의 $i$번째 대각성분은 $g_iu_{i,i}$이므로 [[comparison-of-perron-roots|페론 근의 비교]]의 (4)를 $k = 1$로 쓰면 첫째 부등식을 얻는다. $B$의 $i$번째 열 합은 $\sum_j g_iu_{i,j} = g_i$이므로 같은 항목의 (3)을 열 합에 쓰면 나머지를 얻는다.
:::

## 예시와 반례

:::example[두 유형의 준종]
만든 수로 계산합니다. $g = (9, 4)$이고
$$
U = \begin{pmatrix} \frac12 & \frac12 \\ \frac14 & \frac34 \end{pmatrix}, \quad B = \begin{pmatrix} \frac92 & 1 \\ \frac92 & 3 \end{pmatrix}
$$
이라 합시다. $v = \left(\frac25, \frac35\right)$이면 $Bv = \left(\frac{12}{5}, \frac{18}{5}\right) = 6v$이므로 $r = 6$이고, $\langle g, v \rangle = \frac{18}{5} + \frac{12}{5} = 6$과 맞습니다. $U$의 성분이 모두 양수이므로 어디에서 출발해도 $v$로 갑니다. 극한에서는 적합도가 $9$인 유형보다 $4$인 유형이 더 많습니다. 유형 $1$이 남긴 것은 절반이 $2$로 바뀌고, 유형 $2$가 남긴 것은 $\frac14$만 $1$로 바뀝니다. (5)의 범위는 $\frac92 \le 6$과 $4 < 6 < 9$입니다.
:::

:::example[적합도가 모두 같은 경우]
$g = (c, \dots, c)$이면 (2)에 의해 준종 방정식은 돌연변이 방정식이고, $U$가 원시이면 준종 $v$는 $U$의 고정 확률벡터와 성분이 같습니다. 평균 적합도는 늘 $c$입니다.
:::

:::counterexample[평균 적합도가 줄 수 있다]
첫째 예에서 $p = e_1$로 출발하면 평균 적합도는 $9$입니다. 한 세대 뒤에는 $G(e_1) = \left(\frac12, \frac12\right)$이므로 $\frac{13}{2}$로 줄고, 결국 $6$으로 갑니다. 돌연변이가 없을 때 성립하던 [[mean-fitness-increases|평균 적합도의 증가]]는 준종 방정식에서 성립하지 않습니다. 반대로 $e_2$에서 출발하면 평균 적합도 $4$에서 시작해 $6$으로 갑니다.
:::

:::counterexample[기약이지만 원시가 아니면 오갈 수 있다]
$g = (4, 1)$이고 $U = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이면 $B = \begin{pmatrix} 0 & 1 \\ 4 & 0 \end{pmatrix}$입니다. $U$는 기약이므로 (3)에 의해 고정점이 하나 있고, 그것은 $r = 2$인 $v = \left(\frac13, \frac23\right)$입니다. 그러나 $e_1$에서 출발하면 $e_2$, $e_1$, $e_2$로 오가며 수렴하지 않습니다. (4)에는 원시라는 가정이 필요합니다.
:::

:::counterexample[돌아오는 돌연변이가 없으면 고정점이 둘일 수 있다]
[[mutation-selection-balance|돌연변이와 선택의 균형]]의 첫째 예는 $g = \left(1, \frac{9}{10}\right)$이고
$$
U = \begin{pmatrix} \frac{49}{50} & \frac{1}{50} \\ 0 & 1 \end{pmatrix}, \quad B = \begin{pmatrix} \frac{49}{50} & 0 \\ \frac{1}{50} & \frac{9}{10} \end{pmatrix}
$$
인 준종 방정식입니다(첫째 유형이 야생형). 둘째 유형에서 첫째 유형이 생기지 않으므로 $B$는 기약이 아닙니다. 고정점은 $e_2$와 $\left(\frac45, \frac15\right)$ 둘이고, 어디로 가는지가 출발점에 첫째 유형이 있는지에 달려 있습니다. (3)에서 기약이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[준종 v 에서 가장 흔한 유형이 적합도가 가장 큰 유형일까요?]
꼭 그렇지는 않습니다. 첫째 예에서 적합도가 큰 유형 $1$의 빈도는 $\frac25$로 유형 $2$보다 작습니다. 얼마나 많이 남기는지뿐 아니라 남긴 것 가운데 얼마가 같은 유형인지도 중요합니다.
:::

:::check[모든 적합도를 두 배로 하면 v 와 r 은 어떻게 될까요?]
$B$가 두 배가 되므로 페론 벡터 $v$는 그대로이고 페론 근 $r$은 두 배가 됩니다. 빈도의 움직임은 적합도의 비로만 정해지고, 평균 적합도는 적합도를 재는 단위를 따라갑니다.
:::
