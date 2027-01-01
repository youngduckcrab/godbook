---
title: 평균 적합도의 증가
title_en: Mean Fitness Does Not Decrease
aliases: [평균 적합도의 단조성, 킹먼의 부등식, 선택 방정식의 단조량, mean fitness increases, Kingman inequality, Lyapunov function for the selection equation]
kind: theorem
field: mathematical-biology
msc: ["92D15", "37N25", "26D15"]
level: undergrad
summary: 적합도 행렬이 대칭이면 선택 방정식을 한 번 적용할 때 평균 적합도가 줄지 않고, 그대로인 것은 고정점에서뿐이라는 것을 보인다. 그래서 식을 끝없이 되풀이할 수 있고 고정점이 아닌 주기점이 없으며, 빈도가 수렴하면 극한은 고정점이다. 대칭이 아니면 평균 적합도가 줄 수 있다.
requires: [set, function, matrix, real-number-arithmetic, order-properties-of-reals, finite-sum-of-reals, linearity-and-order-of-finite-sums, sum-over-a-finite-set, maximum-of-finite-set, square-root-exists, mathematical-induction, sequence, limit-of-sequence, limit-is-unique, limit-of-sum-and-product, limits-preserve-inequalities, monotone-convergence-theorem, matrix-vector-product, standard-inner-product, matrix-game, iterates-of-a-map, periodic-point-of-a-map, irreducible-nonnegative-matrix, selection-equation]
proof: full
sources:
  - ref: burger-migration-selection
    loc: "2.2절 Evolutionary dynamics under selection, 식 (2.13)과 그 아래 문단들, p.11, Theorem 2.2 의 9번, p.12"
    checked: original
    note: "(2.13)이 (1)의 부등식과 등호 조건이다. 출처는 증명을 적지 않고 Kingman(1961)의 증명과 Baum–Eagon(1967)의 부등식에서 나온다는 말을 인용한다. 이 항목은 직접 증명한다. 출처는 이어서 평균 적합도가 랴푸노프 함수라서 극한 순환이나 혼돈이 없다고 말한다. 이 항목은 그 가운데 (2)–(4)만 말하고, 모든 궤도가 수렴한다는 출처 Theorem 2.2 의 9번은 다루지 않는다."
  - ref: bratus-replicator-systems
    loc: "1.5절, 식 (1.27)과 그 아래의 식, p.22"
    checked: original
    note: "반수체의 평균 적합도가 한 번에 느는 양을 분산을 평균으로 나눈 것으로 적은 식이 (5)이다. 출처는 번호 붙지 않은 식으로 적는다."
  - ref: holsinger-population-genetics
    loc: "Patterns of natural selection 절 (selection.tex:427–473)"
    checked: original
    note: "출처는 다음 세대의 평균 적합도가 지금보다 작지 않다는 것을 피셔의 정리라는 이름으로 적고, 대립유전자가 둘인 경우의 모습을 그 뒤에서 나누어 설명한다."
  - ref: coop-population-genetics
    loc: "대립유전자가 둘일 때의 변화량의 식 (Chapters/One_locus_selection.tex:378–404)"
    checked: original
    note: "대립유전자가 둘일 때 빈도의 변화량을 평균 적합도의 도함수의 배수로 적고, 이 모형에서 선택은 평균 적합도를 늘리는 쪽으로 움직인다고 설명한다. (1)은 대립유전자가 몇 가지이든 평균 적합도가 한 번에 줄지 않는다는 부등식이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$\operatorname{Mix}_n$은 [[matrix-game|행렬 게임과 혼합 전략]]의 것이고, 비음행렬, 평균 적합도 $\bar w(p) = \langle p, Wp \rangle$, 집합 $\mathcal{D}_W$, 선택 방정식의 함수 $F_W$, 반수체의 함수 $H_g$는 [[selection-equation|선택 방정식]]의 것이다. 반복 $F_W^t$과 고정점은 [[iterates-of-a-map|함수의 반복과 궤도]], 주기점은 [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 것이다. $\mathbb{R}^n$의 점이 $q$로 수렴한다는 것은 $n$개의 성분이 저마다 $q$의 성분으로 [[limit-of-sequence|수렴한다]]는 뜻이다.

$W$가 대칭인 $n \times n$ 비음행렬이고 $p \in \mathcal{D}_W$, 곧 $p \in \operatorname{Mix}_n$이고 $\bar w(p) > 0$이라 하자.

1. (줄지 않는다)
   $$
   \bar w\bigl(F_W(p)\bigr) \ge \bar w(p)
   $$
   이고, 등호는 정확히 $F_W(p) = p$일 때 성립한다.
2. (끝없이 되풀이할 수 있다) $F_W(p) \in \mathcal{D}_W$이다. 따라서 $F_W$는 $\mathcal{D}_W$에서 $\mathcal{D}_W$로의 함수이고, $0$ 이상인 모든 정수 $t$에서 $F_W^t(p)$가 정해진다. 수열 $\bar w\bigl(F_W^t(p)\bigr)$는 단조증가이고 수렴한다.
3. (주기점) $F_W : \mathcal{D}_W \to \mathcal{D}_W$의 주기점은 모두 고정점이다.
4. (극한과 최대점)
   - (i) $t \to \infty$일 때 $F_W^t(p)$가 $q \in \mathbb{R}^n$으로 수렴하면 $q \in \mathcal{D}_W$이고 $F_W(q) = q$이다.
   - (ii) 모든 $x \in \operatorname{Mix}_n$에서 $\bar w(x) \le \bar w(p)$이면 $F_W(p) = p$이다.
5. (반수체) $g \in \mathbb{R}^n$이고 $g > 0$이면, 모든 $x \in \operatorname{Mix}_n$에서 $\bar g = \langle g, x \rangle$로 쓸 때
   $$
   \begin{aligned}
   &\langle g, H_g(x) \rangle - \bar g \\
   &\quad = \frac{1}{\bar g} \sum_{i=1}^{n} x_i\,(g_i - \bar g)^2 \ge 0
   \end{aligned}
   $$
   이고, 등호는 정확히 $H_g(x) = x$일 때 성립한다.
:::

:::english
The set $\operatorname{Mix}_n$ is that of the entry on matrix games and mixed strategies. Nonnegative matrices, the mean fitness $\bar w(p) = \langle p, Wp \rangle$, the set $\mathcal{D}_W$, the function $F_W$ of the selection equation and the function $H_g$ for haploids are those of the entry on the selection equation. The iterates $F_W^t$ and fixed points are as in the entry on iterates and orbits of a map, and periodic points are as in the entry on periodic points and least periods. That points of $\mathbb{R}^n$ converge to $q$ means that each of the $n$ components converges to the corresponding component of $q$.

Let $W$ be a symmetric nonnegative $n \times n$ matrix and let $p \in \mathcal{D}_W$, that is, $p \in \operatorname{Mix}_n$ and $\bar w(p) > 0$.

1. (It does not decrease) We have
   $$
   \bar w\bigl(F_W(p)\bigr) \ge \bar w(p),
   $$
   with equality exactly when $F_W(p) = p$.
2. (The iteration never stops) We have $F_W(p) \in \mathcal{D}_W$. Hence $F_W$ is a function from $\mathcal{D}_W$ to $\mathcal{D}_W$, and $F_W^t(p)$ is defined for every integer $t \ge 0$. The sequence $\bar w\bigl(F_W^t(p)\bigr)$ is monotone increasing and converges.
3. (Periodic points) Every periodic point of $F_W : \mathcal{D}_W \to \mathcal{D}_W$ is a fixed point.
4. (Limits and maximum points)
   - (i) If $F_W^t(p)$ converges to $q \in \mathbb{R}^n$ as $t \to \infty$, then $q \in \mathcal{D}_W$ and $F_W(q) = q$.
   - (ii) If $\bar w(x) \le \bar w(p)$ for every $x \in \operatorname{Mix}_n$, then $F_W(p) = p$.
5. (Haploids) If $g \in \mathbb{R}^n$ and $g > 0$, then for every $x \in \operatorname{Mix}_n$, writing $\bar g = \langle g, x \rangle$,
   $$
   \begin{aligned}
   &\langle g, H_g(x) \rangle - \bar g \\
   &\quad = \frac{1}{\bar g} \sum_{i=1}^{n} x_i\,(g_i - \bar g)^2 \ge 0,
   \end{aligned}
   $$
   with equality exactly when $H_g(x) = x$.
:::

## 직관

평균보다 나은 것의 비율이 늘고 못한 것의 비율이 주니 평균이 오르는 것은 당연해 보입니다. 반수체에서는 정말 그렇습니다. 점수 $g_i$가 정해져 있으므로, 점수가 높은 쪽에 무게를 더 실으면 평균이 오릅니다. (5)는 오르는 양까지 알려 줍니다. 평균이 같다면 점수가 흩어져 있을수록 많이 오릅니다.

이배체에서는 당연하지 않습니다. 대립유전자의 점수인 주변 적합도가 빈도에 따라 바뀌기 때문입니다. 지금 점수가 높은 대립유전자를 늘렸더니 모두의 점수가 떨어질 수도 있지 않을까요? 대칭이 아닌 행렬에서는 실제로 그런 일이 생길 수 있습니다. 아래 반례가 그것입니다.

대칭 $w_{i,j} = w_{j,i}$가 이것을 막습니다. 내가 너를 만나 얻는 것과 네가 나를 만나 얻는 것이 같으면, 어떤 대립유전자를 늘려서 생기는 이득이 상대에게도 똑같이 돌아갑니다. 증명에서는 이 대칭이 꼭 한 번 쓰입니다.

이 정리가 말하는 것은 이 방정식의 성질입니다. 적합도가 세월이 지나도 변하지 않고, 무작위로 교배하며, 돌연변이도 우연도 없다고 둔 식에서 나온 결론이므로, 실제 생물의 적합도가 늘 커진다는 말로 읽으면 안 됩니다. 식을 조금 바꾸면 결론이 깨질 수 있습니다.

평균 적합도가 가장 큰 곳으로 간다는 말도 아닙니다. 오르막으로만 걸어도 가장 높은 산이 아니라 가까운 언덕에서 멈출 수 있습니다.

## 증명

:::idea
$\bar w(F_W(p))$를 세 첨자의 합으로 쓰고, 두 첨자를 바꾼 것과 평균을 내어 주변 적합도의 합을 기하평균으로 아래에서 누른다. 그러면 제곱의 평균이 나타나고, 평균의 제곱으로 다시 누른다. 여기서 대칭을 쓰면 $\sum_j p_j (Wp)_j\sqrt{(Wp)_j}$가 나오는데, 이것은 간단한 삼차식의 부호로 $\bar w(p)\sqrt{\bar w(p)}$ 이상이다. (2)–(4)는 (1)을 되풀이해 쓴다.
:::

:::hint
$m_j = (Wp)_j$라 하자. $\bar w(p)^2\,\bar w(F_W(p))$를 $\sum_{i,j,k} p_ip_jp_k\,w_{i,j}w_{i,k}\,m_k$ 꼴로 써 본다.
:::

:::hint
$m_j + m_k \ge 2\sqrt{m_j}\sqrt{m_k}$를 쓰면 $j$와 $k$의 합이 같은 것의 제곱이 된다.
:::

:::hint
$y, a \ge 0$이면 $(y - a)^2\left(y + \frac a2\right) \ge 0$이다. 이것을 전개해 $y = \sqrt{m_j}$, $a = \sqrt{\bar w(p)}$를 넣는다.
:::

:::proof
첨자의 범위는 모두 $\{1, \dots, n\}$이고, 여러 겹의 합의 순서는 바꿀 수 있다([[sum-over-a-finite-set|유한집합 위의 합]]의 (7)). $\sum_{i,j,k}$는 $\sum_i\sum_j\sum_k$를 줄여 쓴 것이다.

**(1)** $m_j = (Wp)_j \ge 0$, $y_j = \sqrt{m_j}$, $\bar w = \bar w(p) > 0$, $a = \sqrt{\bar w} > 0$이라 하자. $F_W(p)_j = p_jm_j/\bar w$이므로
$$
\bar w^2\,\bar w\bigl(F_W(p)\bigr) = \sum_{i}\sum_{k} p_i\,m_i\,w_{i,k}\,p_k\,m_k
$$
이다. 이 수를 $T$라 하자. $m_i = \sum_j w_{i,j}p_j$를 넣으면
$$
T = \sum_{i,j,k} p_ip_jp_k\,w_{i,j}w_{i,k}\,m_k
$$
이다. $p_ip_jp_kw_{i,j}w_{i,k}$는 $j$와 $k$를 바꾸어도 같으므로, 오른쪽의 $m_k$를 $m_j$로 바꾼 합도 $T$이다. 둘을 더해 $2$로 나누고 $m_j + m_k - 2y_jy_k = (y_j - y_k)^2 \ge 0$을 쓰면
$$
\begin{aligned}
T &= \frac12 \sum_{i,j,k} p_ip_jp_k\,w_{i,j}w_{i,k}(m_j + m_k) \\
&\ge \sum_{i,j,k} p_ip_jp_k\,w_{i,j}w_{i,k}\,y_jy_k \\
&= \sum_{i} p_i\,z_i^2
\end{aligned}
$$
이다. 여기서 $z_i = \sum_j w_{i,j}p_jy_j$이다. $z = \sum_i p_iz_i$라 하면 $\sum_i p_i = 1$이므로
$$
0 \le \sum_{i} p_i(z_i - z)^2 = \sum_{i} p_iz_i^2 - z^2
$$
이다. 곧 $T \ge z^2$이다. $W$가 대칭이므로
$$
\begin{aligned}
z &= \sum_{j} p_jy_j \sum_{i} w_{i,j}\,p_i \\
&= \sum_{j} p_jy_j \sum_{i} w_{j,i}\,p_i = \sum_{j} p_j\,y_j^3
\end{aligned}
$$
이다. 대칭은 여기서만 쓰인다.

모든 $j$에서
$$
(y_j - a)^2\Bigl(y_j + \frac a2\Bigr) = y_j^3 - \frac32 a\,y_j^2 + \frac12 a^3
$$
이고 왼쪽은 $0$ 이상이다. $p_j$를 곱해 더하면 $\sum_j p_jy_j^2 = \sum_j p_jm_j = \bar w = a^2$이므로
$$
\begin{aligned}
0 &\le \sum_{j} p_j(y_j - a)^2\Bigl(y_j + \frac a2\Bigr) \\
&= z - \frac32 a^3 + \frac12 a^3 = z - a^3
\end{aligned}
$$
이다. 따라서 $z \ge a^3 > 0$이고 $T \ge z^2 \ge a^6 = \bar w^3$이다. $\bar w^2$으로 나누면 부등식을 얻는다.

등호가 성립하면 $z^2 = a^6$이고 $z$와 $a^3$은 양수이므로 $z = a^3$이다. 그러면 위의 합의 항 $p_j(y_j - a)^2\left(y_j + \frac a2\right)$은 모두 $0$이다. $y_j + \frac a2 > 0$이므로 $p_j > 0$인 모든 $j$에서 $y_j = a$, 곧 $m_j = \bar w$이다. [[selection-equation|선택 방정식]]의 (4)에 의해 $F_W(p) = p$이다. 거꾸로 $F_W(p) = p$이면 부등식의 두 변은 같은 수이다.

**(2)** 선택 방정식의 (3)에 의해 $F_W(p) \in \operatorname{Mix}_n$이고, (1)에 의해 $\bar w(F_W(p)) \ge \bar w(p) > 0$이므로 $F_W(p) \in \mathcal{D}_W$이다. (1)을 $F_W^t(p)$에 쓰면 $\bar w(F_W^{t+1}(p)) \ge \bar w(F_W^t(p))$이다. $W$의 가장 큰 성분을 $M$이라 하면 모든 $x \in \operatorname{Mix}_n$에서 $\bar w(x) \le M\sum_i\sum_j x_ix_j = M$이다. 위로 유계인 단조증가 수열이므로 [[monotone-convergence-theorem|단조수렴정리]]에 의해 수렴한다.

**(3)** $k \ge 1$이고 $F_W^k(p) = p$라 하자. (2)에 의해
$$
\bar w(p) \le \bar w\bigl(F_W(p)\bigr) \le \bar w\bigl(F_W^k(p)\bigr) = \bar w(p)
$$
이므로 $\bar w(F_W(p)) = \bar w(p)$이고, (1)에 의해 $F_W(p) = p$이다.

**(4)** (i) $q^{(t)} = F_W^t(p)$라 하자. 성분마다의 극한에서 부등식과 합이 지켜지므로([[limits-preserve-inequalities|극한과 부등식]]의 (3), [[limit-of-sum-and-product|극한의 연산]]의 (1)) $q \in \operatorname{Mix}_n$이다. $(Wx)_i$와 $\bar w(x)$는 $x$의 성분을 더하고 곱해 만든 식이므로 $(Wq^{(t)})_i$는 $(Wq)_i$로, $\bar w(q^{(t)})$는 $\bar w(q)$로 수렴한다. (2)에 의해 모든 $t$에서 $\bar w(q^{(t)}) \ge \bar w(p)$이므로 $\bar w(q) \ge \bar w(p) > 0$이고 $q \in \mathcal{D}_W$이다. 몫의 극한에 의해 $F_W(q^{(t)})_i$는 $F_W(q)_i$로 수렴한다. 한편 $F_W(q^{(t)}) = q^{(t+1)}$의 $i$번째 성분은 $q_i$로 수렴한다. 극한은 하나이므로 $F_W(q) = q$이다.

(ii) $F_W(p) \in \operatorname{Mix}_n$이므로 가정에 의해 $\bar w(F_W(p)) \le \bar w(p)$이다. (1)과 함께 등호가 성립하므로 $F_W(p) = p$이다.

**(5)** $g > 0$이므로 $\bar g > 0$이다. $H_g(x)_i = g_ix_i/\bar g$이므로 $\langle g, H_g(x) \rangle = \frac{1}{\bar g}\sum_i x_ig_i^2$이고,
$$
\begin{aligned}
&\sum_{i} x_i(g_i - \bar g)^2 \\
&\quad = \sum_{i} x_ig_i^2 - 2\bar g \cdot \bar g + \bar g^2 \\
&\quad = \sum_{i} x_ig_i^2 - \bar g^2
\end{aligned}
$$
이다. $\bar g$로 나누면 등식을 얻는다. 오른쪽이 $0$인 것은 정확히 $x_i > 0$인 모든 $i$에서 $g_i = \bar g$일 때이고, 이것은 모든 $i$에서 $g_ix_i/\bar g = x_i$인 것과 같다.
:::

## 예시와 반례

:::example[한 걸음에 오르는 양]
만든 수 $W = \begin{pmatrix} \frac12 & 1 \\ 1 & \frac34 \end{pmatrix}$과 $p = \left(\frac12, \frac12\right)$에서는 $\bar w(p) = \frac{13}{16} = 0.8125$이고 $F_W(p) = \left(\frac{6}{13}, \frac{7}{13}\right)$입니다. 다음 세대의 평균 적합도는
$$
\begin{aligned}
&\tfrac12\cdot\tfrac{36}{169} + 2\cdot\tfrac{42}{169} + \tfrac34\cdot\tfrac{49}{169} \\
&\quad = \tfrac{555}{676} = 0.8210\cdots
\end{aligned}
$$
로 조금 커졌습니다.
:::

:::example[가장 높은 곳이 아닌 고정점]
$W = \begin{pmatrix} 1 & \frac12 \\ \frac12 & \frac34 \end{pmatrix}$이라 합시다. $e_1$과 $e_2$는 모두 고정점이고 $\bar w(e_1) = 1$, $\bar w(e_2) = \frac34$입니다. $e_2$에 있는 집단은 평균 적합도가 더 큰 $e_1$이 있어도 움직이지 않습니다. (4)의 (ii)의 역은 성립하지 않습니다.
:::

:::counterexample[대칭이 아니면 줄 수 있다]
$W = \begin{pmatrix} 2 & 4 \\ 1 & 3 \end{pmatrix}$이고 $p = \left(\frac12, \frac12\right)$이라 합시다. $Wp = (3, 2)$이고 $\bar w(p) = \frac52$이므로 $F_W(p) = \left(\frac35, \frac25\right)$입니다. 그런데
$$
\begin{aligned}
&\bar w\bigl(F_W(p)\bigr) \\
&\quad = \tfrac{2 \cdot 9 + 4 \cdot 6 + 1 \cdot 6 + 3 \cdot 4}{25} = \tfrac{12}{5}
\end{aligned}
$$
로 $\frac52$보다 작습니다. 이 행렬에서는 상대가 $2$일 때 누구나 더 많이 얻고, 같은 상대 앞에서는 늘 $1$이 $2$보다 더 얻습니다. 그래서 $1$이 늘어나는데, $1$이 늘면 모두에게 나쁩니다.
:::

:::counterexample[대칭이 아니면 다음 걸음이 없을 수 있다]
$W = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이고 $p = \left(\frac12, \frac12\right)$이라 합시다. $Wp = \left(\frac12, 0\right)$이고 $\bar w(p) = \frac14$이므로 $F_W(p) = (1, 0) = e_1$입니다. 그러나 $\bar w(e_1) = 0$이어서 그다음은 정할 수 없습니다. (2)가 대칭에 기대고 있다는 것을 보여 줍니다.
:::

## 확인 질문

:::check[평균 적합도가 수렴하면 빈도도 수렴한다고 할 수 있을까요?]
이 정리만으로는 그렇게 말할 수 없습니다. (2)가 말하는 것은 수 $\bar w(F_W^t(p))$의 수렴이고, 평균 적합도가 같은 빈도는 여럿일 수 있습니다. (4)의 (i)은 빈도가 수렴한다고 가정했을 때 극한이 무엇인지를 말합니다.
:::

:::check[모든 유전자형의 적합도가 같으면 등호는 언제 성립할까요?]
늘 성립합니다. 모든 $w_{i,j} = c > 0$이면 모든 $i$에서 $(Wp)_i = c$이므로 모든 빈도가 고정점이고, 평균 적합도는 늘 $c$입니다.
:::
