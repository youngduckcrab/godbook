---
title: 고리 지우기
title_en: Loop Erasure
aliases: [고리를 지운 경로, 경로의 고리 지우기, 마지막 방문 시각, loop erasure, loop-erased path, loop-erased walk]
kind: definition
field: probability
msc: ["60G50", "05C38", "05C81"]
level: undergrad
summary: 유한한 경로에서 제자리로 돌아온 부분을 차례로 지워 점이 되풀이되지 않는 경로를 얻는 방법을, 점마다 마지막으로 방문한 시각을 따라가는 꼴로 정의한다. 이 절차가 유한 번에 끝나고 결과가 단순 경로라는 것, 지운 부분과 남은 부분으로 쪼개는 방법이 하나뿐이라는 것을 증명한다.
requires: [weighted-network, path-space-of-a-network, function, injective-surjective-bijective, prime-number, well-ordering-principle, mathematical-induction, recursion-theorem, finite-set, adding-or-removing-an-element, finite-sum-of-reals]
sources:
  - ref: kozdron-richards-stroock-wilson-algorithm
    loc: "5. Wilson's Algorithm and Kirchhoff's Formula (p.10–11)"
    checked: original
    note: "출처는 고리가 없는 연결 그래프 위의 걷기를 집합 Δ 에 처음 닿을 때까지 잘라 놓고, 그 조각에서 'erasing all of its loops (i.e., cycles)' 로 얻는 경로가 차례로 지나는 점을 적는다(p.10). 지우는 차례를 따로 정하지는 않는다. p.11 의 증명은 y₁ 을 m₁ 번째로 방문한 뒤 다시 방문하지 않고 y₂ 로 가는 사건으로 나누는데, 그 m₁ 번째 방문의 시각이 이 항목의 마지막 방문 시각 t₀ 이다. y₂, …, y_{K−1} 에서도 같다. 이 항목은 아무 회로망의 아무 유한 경로에서 정의하고, 쪼개기를 (4)의 전단사로 적었다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, 이웃 $\operatorname{nb}(x)$, $n$걸음 경로, 단순 경로는 [[weighted-network|회로망과 전도도]]의 것이고, $\operatorname{sh}_a \omega$, $\operatorname{pre}_x \eta$, $\operatorname{rev} \omega$는 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 것이다. 정수의 집합의 최대 원소는 [[well-ordering-principle|정렬 원리]], 제한 $\omega|_X$는 [[adding-or-removing-an-element]], 유한 합과 빈 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. 아래에서 $(V, c)$는 회로망이고 $n$은 $0$ 이상인 정수이며 $\omega$는 $(V, c)$의 $n$걸음 경로이다. $(V, c)$에 고리가 있어도 되고, 연결 회로망이라고 가정하지 않는다.

**마지막 방문 시각.** $0 \le t \le n$인 정수 $t$에 대하여, $0 \le s \le n$이고 $\omega(s) = \omega(t)$인 정수 $s$ 전체의 집합은 $t$를 원소로 갖고 $n$이 상계이므로 최대 원소를 갖는다. 그 최대 원소를 $\operatorname{lv}_\omega(t)$로 쓰고, $\omega$가 점 $\omega(t)$를 **마지막으로 방문한 시각**이라 한다.

**고리 지우기.** 정수 $t_0, t_1, \dots$을 다음과 같이 차례로 정한다.

- $t_0 = \operatorname{lv}_\omega(0)$이다.
- $t_k < n$이면 $t_{k+1} = \operatorname{lv}_\omega(t_k + 1)$이다.
- $t_k = n$이면 멈춘다.

아래 (1)에 의해 이 절차는 유한 번 만에 $t_m = n$에서 멈춘다. $k$에서의 값이 $\omega(t_k)$인 함수 $\{0, \dots, m\} \to V$를 $\operatorname{LE}(\omega)$로 쓰고, $\omega$에서 **고리를 지운 경로**(loop erasure of $\omega$)라 한다. 곧 지금 있는 점을 마지막으로 방문한 시각으로 건너뛰고, 거기서 $\omega$의 다음 걸음을 따라가는 일을 되풀이한다. 지우는 것은 어떤 점에서 떠나 그 점으로 돌아오는 부분이고, 회로망의 고리 $c(x, x) > 0$만을 뜻하지 않는다. 고리를 따라 제자리에 머문 걸음은 그런 부분의 하나이다.

다음이 성립한다. $t_0, \dots, t_m$은 $\omega$에서 위와 같이 정한 것이다.

1. (유한 번에 끝난다) $\omega$에 대하여 $m$과 $t_0, \dots, t_m$은 하나로 정해지고 $0 \le t_0 < t_1 < \dots < t_m = n$이다. 따라서 $0 \le m \le n$이다.
2. (단순 경로) $\operatorname{LE}(\omega)$는 $\omega(0)$에서 $\omega(n)$으로 가는 $m$걸음 단순 경로이다. $1 \le k \le m$이면 $\operatorname{LE}(\omega)$의 $k$번째 걸음은 $\omega$가 시각 $t_{k-1}$에서 $t_{k-1} + 1$로 갈 때의 걸음이다. 곧 $\operatorname{LE}(\omega)(k) = \omega(t_{k-1} + 1)$이다.
3. (걸음의 수)
   - (i) $m = 0$인 것은 정확히 $\omega(0) = \omega(n)$일 때이다. 특히 $n = 0$이면 $\operatorname{LE}(\omega) = \omega$이다.
   - (ii) $\operatorname{LE}(\omega) = \omega$인 것은 정확히 $\omega$가 단순 경로일 때이고, 정확히 $m = n$일 때이다.
4. (쪼개기) $m$이 $0$ 이상인 정수이고 $\gamma$가 $k$에서의 값이 $y_k$인 $m$걸음 단순 경로라 하자. $0 \le k \le m$인 $k$마다 $0$ 이상인 정수 $n_k$와, $y_k$에서 $y_k$로 가고 $y_0, \dots, y_{k-1}$을 지나지 않는 $n_k$걸음 경로 $\ell_k$를 하나씩 정한 열 $(\ell_0, \dots, \ell_m)$ 전체의 집합을 $\mathcal{B}(\gamma)$라 하자. 이런 열에 대하여
   $$
   T_k = k + \sum_{j=0}^{k} n_j \quad (0 \le k \le m)
   $$
   로 두고 $T_{-1} = -1$로 둔다. $0 \le k \le m$, $0 \le h \le n_k$에서
   $$
   \omega(T_{k-1} + 1 + h) = \ell_k(h)
   $$
   인 함수 $\omega : \{0, \dots, T_m\} \to V$는 꼭 하나 있고 $T_m$걸음 경로이다. 이것을 열 $(\ell_0, \dots, \ell_m)$의 **이음**이라 하자. 곧 $\ell_0$을 걷고, $y_0$에서 $y_1$로 한 걸음 가고, $\ell_1$을 걷는 식으로 이어서 $\ell_m$까지 걷는 것이다. 열을 그 이음으로 보내는 함수는 $\mathcal{B}(\gamma)$에서 $\operatorname{LE}(\omega) = \gamma$인 유한 경로 $\omega$ 전체의 집합으로의 전단사이고, 이음 $\omega$에서 위의 절차로 정한 시각은 $t_k = T_k$이다.
5. (첫 조각 떼기) $\omega(0) = y$라 하자.
   - (i) $\omega(n) \ne y$이면 $t_0 < n$이다. 이때 $\omega|_{\{0, \dots, t_0\}}$은 $y$에서 $y$로 가는 경로이고, $\omega' = \operatorname{sh}_{t_0 + 1} \omega$는 $y$의 이웃에서 시작하고 $y$를 지나지 않는 경로이며
     $$
     \operatorname{LE}(\omega) = \operatorname{pre}_y \operatorname{LE}(\omega')
     $$
     이다.
   - (ii) $\ell$이 $y$에서 $y$로 가는 $a$걸음 경로이고 $\omega'$이 $y$의 이웃에서 시작하고 $y$를 지나지 않는 $b$걸음 경로이면, $\omega|_{\{0, \dots, a\}} = \ell$이고 $\operatorname{sh}_{a+1} \omega = \omega'$인 $(a + 1 + b)$걸음 경로 $\omega$가 꼭 하나 있다. 이 $\omega$에서 $t_0 = a$이고 $\operatorname{LE}(\omega) = \operatorname{pre}_y \operatorname{LE}(\omega')$이다.
:::

:::english
Networks, the neighbours $\operatorname{nb}(x)$, $n$-step paths and simple paths are as in the entry on networks and conductances, and $\operatorname{sh}_a \omega$, $\operatorname{pre}_x \eta$ and $\operatorname{rev} \omega$ are as in the entry on random walks on a network and their path spaces. The greatest element of a set of integers is as in the entry on the well-ordering principle, the restriction $\omega|_X$ is as in the entry on adding or removing an element, and finite sums and the empty sum are as in the entry on finite sums of real numbers. Below, $(V, c)$ is a network, $n$ is a nonnegative integer and $\omega$ is an $n$-step path in $(V, c)$. The network may have loops, and we do not assume that it is connected.

**Last visits.** For an integer $t$ with $0 \le t \le n$, the set of all integers $s$ with $0 \le s \le n$ and $\omega(s) = \omega(t)$ contains $t$ and is bounded above by $n$, so it has a greatest element. We write $\operatorname{lv}_\omega(t)$ for that greatest element and call it the time of the **last visit** of $\omega$ to the point $\omega(t)$.

**Loop erasure.** Define integers $t_0, t_1, \dots$ one after another as follows.

- $t_0 = \operatorname{lv}_\omega(0)$.
- If $t_k < n$, then $t_{k+1} = \operatorname{lv}_\omega(t_k + 1)$.
- If $t_k = n$, stop.

By (1) below this procedure stops after finitely many steps, at some $t_m = n$. We write $\operatorname{LE}(\omega)$ for the function $\{0, \dots, m\} \to V$ whose value at $k$ is $\omega(t_k)$, and call it the **loop erasure** of $\omega$. That is, we repeatedly jump to the time of the last visit to the current point and then follow the next step of $\omega$. What is erased are the parts that leave a point and come back to it; this does not mean only the loops $c(x, x) > 0$ of the network. A step that stays in place along a loop is one instance of such a part.

The following hold. Here $t_0, \dots, t_m$ are the times obtained from $\omega$ as above.

1. (It ends) The integer $m$ and the times $t_0, \dots, t_m$ are uniquely determined by $\omega$, and $0 \le t_0 < t_1 < \dots < t_m = n$. Hence $0 \le m \le n$.
2. (A simple path) $\operatorname{LE}(\omega)$ is an $m$-step simple path from $\omega(0)$ to $\omega(n)$. If $1 \le k \le m$, then the $k$th step of $\operatorname{LE}(\omega)$ is the step taken by $\omega$ from time $t_{k-1}$ to time $t_{k-1} + 1$; that is, $\operatorname{LE}(\omega)(k) = \omega(t_{k-1} + 1)$.
3. (The number of steps)
   - (i) $m = 0$ exactly when $\omega(0) = \omega(n)$. In particular $\operatorname{LE}(\omega) = \omega$ if $n = 0$.
   - (ii) $\operatorname{LE}(\omega) = \omega$ exactly when $\omega$ is a simple path, and exactly when $m = n$.
4. (Splitting) Let $m$ be a nonnegative integer and let $\gamma$ be an $m$-step simple path whose value at $k$ is $y_k$. Let $\mathcal{B}(\gamma)$ be the set of all sequences $(\ell_0, \dots, \ell_m)$ obtained by choosing, for each $k$ with $0 \le k \le m$, a nonnegative integer $n_k$ and an $n_k$-step path $\ell_k$ from $y_k$ to $y_k$ that does not pass through $y_0, \dots, y_{k-1}$. For such a sequence put
   $$
   T_k = k + \sum_{j=0}^{k} n_j \quad (0 \le k \le m)
   $$
   and $T_{-1} = -1$. There is exactly one function $\omega : \{0, \dots, T_m\} \to V$ with
   $$
   \omega(T_{k-1} + 1 + h) = \ell_k(h)
   $$
   for $0 \le k \le m$ and $0 \le h \le n_k$, and it is a $T_m$-step path. We call it the **concatenation** of the sequence $(\ell_0, \dots, \ell_m)$. That is, we walk along $\ell_0$, take one step from $y_0$ to $y_1$, walk along $\ell_1$, and so on up to $\ell_m$. Sending a sequence to its concatenation is a bijection from $\mathcal{B}(\gamma)$ to the set of all finite paths $\omega$ with $\operatorname{LE}(\omega) = \gamma$, and the times obtained from the concatenation $\omega$ by the procedure above are $t_k = T_k$.
5. (Removing the first piece) Let $\omega(0) = y$.
   - (i) If $\omega(n) \ne y$, then $t_0 < n$. In this case $\omega|_{\{0, \dots, t_0\}}$ is a path from $y$ to $y$, the path $\omega' = \operatorname{sh}_{t_0 + 1} \omega$ starts at a neighbour of $y$ and does not pass through $y$, and
     $$
     \operatorname{LE}(\omega) = \operatorname{pre}_y \operatorname{LE}(\omega').
     $$
   - (ii) If $\ell$ is an $a$-step path from $y$ to $y$ and $\omega'$ is a $b$-step path that starts at a neighbour of $y$ and does not pass through $y$, then there is exactly one $(a + 1 + b)$-step path $\omega$ with $\omega|_{\{0, \dots, a\}} = \ell$ and $\operatorname{sh}_{a+1} \omega = \omega'$. For this $\omega$ we have $t_0 = a$ and $\operatorname{LE}(\omega) = \operatorname{pre}_y \operatorname{LE}(\omega')$.
:::

## 직관

길을 헤매며 걸은 사람의 발자취에서 헛걸음을 지운다고 생각하면 됩니다. 처음 자리로 몇 번이나 되돌아왔더라도, 마지막으로 그 자리를 떠난 뒤의 걸음만 남기면 앞의 헛걸음은 한꺼번에 사라집니다. 그 걸음으로 옮겨 간 다음 점에서도 같은 일을 합니다. 남은 길에는 같은 점이 두 번 나오지 않습니다.

남은 길의 걸음은 모두 실제로 걸은 걸음입니다((2)). 점마다 마지막으로 떠날 때의 걸음이 남는 것이고, 새 걸음이 생기지는 않습니다.

(4)는 지우기를 거꾸로 하는 것입니다. 남은 길 $\gamma$가 정해져 있을 때, 그것을 남기는 경로는 모두 $\gamma$의 점마다 제자리로 돌아오는 경로를 하나씩 끼워 넣어 얻습니다. 다만 $y_k$에 끼워 넣는 것은 앞의 점 $y_0, \dots, y_{k-1}$을 지나면 안 됩니다. 그 점들은 이미 마지막으로 떠난 점이기 때문입니다. $0$걸음 경로를 끼워 넣어도 되고, 그것은 아무것도 끼워 넣지 않는다는 뜻입니다. 이 쪼개기가 하나뿐이어서, 고리를 지운 경로가 $\gamma$일 확률을 셀 때 끼워 넣는 조각마다의 합을 따로 구해 곱할 수 있습니다.

경로를 따라 걸으면서 같은 점에 돌아올 때마다 그 사이를 지워 나가도 됩니다. 아래의 첫 예시에서 두 방법을 나란히 해 봅니다.

## 성질의 증명

:::idea
$t_k$는 점 $\omega(t_k)$를 마지막으로 방문한 시각이므로 그 뒤에는 이 점이 나오지 않는다. 시각이 커진다는 것, 점이 되풀이되지 않는다는 것, 쪼갠 조각이 앞의 점을 지나지 않는다는 것이 모두 이 한 문장에서 나온다.
:::

:::proof
정수의 순서는 [[prime-number]]의 (Z1)과 정렬 원리의 (Z5)–(Z8)로 다룬다. $0 \le t \le n$인 $t$에서 $\operatorname{lv}_\omega(t) \ge t$이고 $\omega(\operatorname{lv}_\omega(t)) = \omega(t)$이며, $\operatorname{lv}_\omega(t) < s \le n$이면 $\omega(s) \ne \omega(t)$이다. 이것을 $(\ast)$라 하자.

**(1)의 증명.** 값이 $0 \le t < n$에서 $\operatorname{lv}_\omega(t + 1)$, $t = n$에서 $n$인 함수 $g : \{0, \dots, n\} \to \{0, \dots, n\}$를 생각하자. [[recursion-theorem|재귀 정리]]에 의해 $s(1) = \operatorname{lv}_\omega(0)$이고 모든 자연수 $k$에서 $s(k + 1) = g(s(k))$인 함수 $s : \mathbb{N} \to \{0, \dots, n\}$이 꼭 하나 있다. $s(k) < n$이면 $(\ast)$에 의해 $s(k + 1) \ge s(k) + 1$이다. 모든 $k \le n + 2$에서 $s(k) < n$이라면 [[mathematical-induction|수학적 귀납법]]으로 $s(k) \ge k - 1$ ($1 \le k \le n + 2$)이 되어 $s(n + 2) \ge n + 1$이고, 이것은 $s(n + 2) \le n$과 어긋난다. 따라서 $s(k) = n$인 자연수 $k$가 있고, 그 가운데 가장 작은 것을 $m + 1$이라 하면(정렬 원리의 (2)) $t_k = s(k + 1)$ ($0 \le k \le m$)이 진술의 절차가 정하는 시각이다. $k < m$이면 $t_k < n$이므로 $t_k < t_{k+1}$이다. $0 \le t_0$과 이 부등식에서 $t_k \ge k$이므로 $m \le t_m = n$이다.

**(2)의 증명.** $0 \le k \le m$이면 $t_k$는 $\operatorname{lv}_\omega$의 값이므로 $(\ast)$에 의해 $t_k < s \le n$인 모든 $s$에서 $\omega(s) \ne \omega(t_k)$이다. 이것을 $(\ast\ast)$라 하자. $j < k \le m$이면 $t_j < t_k$이므로 $\omega(t_k) \ne \omega(t_j)$이다. 따라서 $\operatorname{LE}(\omega)$는 단사이다. $1 \le k \le m$이면 $\omega(t_k) = \omega(t_{k-1} + 1)$이고 이것은 $\omega(t_{k-1})$의 이웃이다. $\omega(t_0) = \omega(0)$이고 $\omega(t_m) = \omega(n)$이다.

**(3)의 증명.** (i) $m = 0$인 것은 정확히 $t_0 = n$일 때, 곧 $\operatorname{lv}_\omega(0) = n$일 때이고, 이것은 정확히 $\omega(n) = \omega(0)$일 때이다. $n = 0$이면 $m = 0$이고 $t_0 = 0$이다.

(ii) $\omega$가 단순 경로이면 모든 $t$에서 $\operatorname{lv}_\omega(t) = t$이므로 $t_k = k$이고 $m = n$, $\operatorname{LE}(\omega) = \omega$이다. $\operatorname{LE}(\omega) = \omega$이면 정의역이 같으므로 $m = n$이다. $m = n$이면 $0 \le t_0 < \dots < t_n = n$에서 $t_k \ge k$이고 $t_k \le n - (n - k) = k$이므로 $t_k = k$이며, $\omega = \operatorname{LE}(\omega)$는 (2)에 의해 단순 경로이다.

**(4)의 증명.** $n_k \ge 0$이므로 $T_{-1} < T_0 < \dots < T_m$이고 $T_k = T_{k-1} + 1 + n_k$이다. 따라서 $0 \le s \le T_m$인 정수 $s$마다 $T_{k-1} < s \le T_k$인 $k$가 꼭 하나 있고, $s = T_{k-1} + 1 + h$인 $h$는 $0 \le h \le n_k$이다. 그래서 진술의 함수 $\omega$가 꼭 하나 있다. $s$와 $s + 1$이 같은 조각에 있으면 $\ell_k$가 경로이므로 $\omega(s + 1)$은 $\omega(s)$의 이웃이다. $s = T_k$이고 $k < m$이면 $\omega(s) = \ell_k(n_k) = y_k$, $\omega(s + 1) = \ell_{k+1}(0) = y_{k+1}$이고, $\gamma$가 경로이므로 둘은 이웃이다. 따라서 $\omega$는 $T_m$걸음 경로이다.

*이음의 고리를 지우면 $\gamma$이다.* $0 \le k \le m$이라 하자. $\omega(T_{k-1} + 1) = y_k = \omega(T_k)$이고, $T_k$보다 뒤의 시각은 $j > k$인 조각 $\ell_j$에 있으며 $\ell_j$는 $y_k$를 지나지 않는다. 따라서 $\operatorname{lv}_\omega(T_{k-1} + 1) = T_k$이다. $k = 0$에서 $t_0 = T_0$이고, $t_{k-1} = T_{k-1}$이면 $t_k = \operatorname{lv}_\omega(T_{k-1} + 1) = T_k$이다. 그러므로 $t_k = T_k$ ($0 \le k \le m$)이고 $T_m$은 마지막 시각이므로 절차는 거기서 멈춘다. $\operatorname{LE}(\omega)(k) = \omega(T_k) = y_k$이다.

*단사.* 두 열의 이음이 같은 $\omega$이면 두 열의 $T_k$는 모두 $\omega$에서 정해진 $t_k$이다. $n_k = T_k - T_{k-1} - 1$과 $\ell_k(h) = \omega(T_{k-1} + 1 + h)$도 같으므로 두 열은 같다.

*전사.* $\operatorname{LE}(\omega) = \gamma$인 $n$걸음 경로 $\omega$를 생각하자. $t_{-1} = -1$로 두고, $0 \le k \le m$에서 $n_k = t_k - t_{k-1} - 1 \ge 0$, $\ell_k(h) = \omega(t_{k-1} + 1 + h)$ ($0 \le h \le n_k$)로 둔다. $\ell_k$는 $n_k$걸음 경로이다. 그 끝 점은 $\omega(t_k) = y_k$이고 처음 점은 $k = 0$이면 $\omega(0) = y_0$, $k \ge 1$이면 (2)에 의해 $\omega(t_{k-1} + 1) = y_k$이다. $j < k$이면 $\ell_k$의 시각은 모두 $t_j$보다 뒤이므로 $(\ast\ast)$에 의해 $\ell_k$는 $y_j$를 지나지 않는다. 따라서 $(\ell_0, \dots, \ell_m) \in \mathcal{B}(\gamma)$이다. $T_k = t_k$이므로 그 이음은 $\omega$이다.

**(5)의 증명.** (ii) $\ell(a) = y$이고 $\omega'(0)$이 $y$의 이웃이므로, $0 \le s \le a$에서 $\ell(s)$, $a + 1 \le s \le a + 1 + b$에서 $\omega'(s - a - 1)$을 값으로 하는 함수 $\omega$는 경로이고, 조건을 만족하는 것은 이것뿐이다. $\omega(a) = y$이고 $a$보다 뒤에서는 $y$를 지나지 않으므로 $t_0 = a$이다. $s \ge a + 1$이면 $\omega(s) \ne y$이고, $\omega$가 $\omega(s)$를 마지막으로 방문한 시각은 $a + 1$ 이상이므로 $\operatorname{lv}_\omega(s) = a + 1 + \operatorname{lv}_{\omega'}(s - a - 1)$이다. $\omega'$에서 정한 시각을 $t'_0, \dots, t'_{m'}$이라 하면 $t_1 = \operatorname{lv}_\omega(a + 1) = a + 1 + t'_0$이고, 같은 식을 되풀이하면(귀납법) $t_{k+1} = a + 1 + t'_k$ ($0 \le k \le m'$)이며 $t_{m'+1}$이 $\omega$의 마지막 시각이다. 따라서 $\operatorname{LE}(\omega)(0) = y$이고 $\operatorname{LE}(\omega)(k + 1) = \omega'(t'_k) = \operatorname{LE}(\omega')(k)$이다.

(i) $\omega(n) \ne \omega(0)$이면 (3)의 (i)에 의해 $m \ge 1$이고 $t_0 < n$이다. $\omega|_{\{0, \dots, t_0\}}$은 $\omega(0) = y$에서 $\omega(t_0) = y$로 가는 경로이다. $\omega'$은 $y$의 이웃 $\omega(t_0 + 1)$에서 시작하고 $(\ast\ast)$에 의해 $y$를 지나지 않는다. $\omega$는 $\ell = \omega|_{\{0, \dots, t_0\}}$과 $\omega'$에 (ii)를 쓴 경로이므로 등식은 (ii)이다.
:::

## 예시와 반례

:::example[여덟 걸음 경로에서 두 방법으로 지우기]
서로 다른 네 점 $a$, $b$, $u$, $w$가 모두 서로 이웃이고 $b$에 고리가 있는 회로망에서, 값이 차례로
$$
a, u, a, b, b, w, u, w, u
$$
인 $8$걸음 경로 $\omega$를 봅시다. $a$를 마지막으로 방문한 시각은 $2$이므로 $t_0 = 2$입니다. 다음 점은 $\omega(3) = b$이고 $b$의 마지막 방문은 $4$이므로 $t_1 = 4$입니다. 시각 $3$에서 $4$로 고리를 따라 머문 걸음이 여기서 지워집니다. 다음 점은 $\omega(5) = w$이고 마지막 방문은 $7$이므로 $t_2 = 7$, 그다음은 $\omega(8) = u$이고 $t_3 = 8$입니다. $\operatorname{LE}(\omega)$의 값은 차례로 $a, b, w, u$입니다.

끼워 넣은 조각은 $\ell_0 = (a, u, a)$, $\ell_1 = (b, b)$, $\ell_2 = (w, u, w)$, $\ell_3 = (u)$이고 걸음 수는 $2$, $1$, $2$, $0$입니다. $3 + 2 + 1 + 2 + 0 = 8$로 (4)의 $T_3$과 맞습니다.

걸으면서 지우는 방법으로도 해 봅시다. $a, u, a$에서 $a$로 돌아왔으므로 $a$만 남기고, $a, b, b$에서 $a, b$를 남깁니다. $a, b, w, u, w$에서 $w$로 돌아왔으므로 $a, b, w$를 남기고, 끝으로 $u$를 붙입니다. 결과는 같은 $a, b, w, u$입니다.
:::

:::example[두 점 회로망의 경로]
점이 $1$과 $2$이고 $c(1, 2) = 1$이며 고리가 없는 회로망에서 $1$에서 시작하는 $n$걸음 경로는 $1, 2, 1, 2, \dots$ 하나뿐입니다. $n$이 짝수이면 처음과 끝이 같으므로 $\operatorname{LE}(\omega)$는 $1$에 머무는 $0$걸음 경로이고, $n$이 홀수이면 $1$에서 $2$로 가는 한 걸음 경로입니다. 뒤의 경우 $t_0 = n - 1$, $t_1 = n$입니다.
:::

:::counterexample[거꾸로 읽은 뒤 지우면 달라지는 네 걸음 경로]
세 점 $a$, $b$, $u$가 서로 이웃인 회로망에서 값이 차례로 $a, b, a, u, b$인 $4$걸음 경로 $\omega$를 봅시다. $a$의 마지막 방문은 $2$이고 그다음 점은 $u$이므로 $\operatorname{LE}(\omega)$의 값은 $a, u, b$입니다. 거꾸로 읽은 $\operatorname{rev} \omega$의 값은 $b, u, a, b, a$입니다. $b$의 마지막 방문은 $3$이고 그다음 점은 $a$이므로 $\operatorname{LE}(\operatorname{rev} \omega)$의 값은 $b, a$입니다. 그런데 $\operatorname{LE}(\omega)$를 거꾸로 읽으면 $b, u, a$입니다. 이 $\omega$에서는 $\operatorname{LE}(\operatorname{rev} \omega) \ne \operatorname{rev} \operatorname{LE}(\omega)$이고 걸음의 수도 다릅니다. 제자리로 돌아온 두 부분 $a, b, a$와 $b, a, u, b$가 겹쳐 있어서, 어느 쪽을 먼저 지우는지에 따라 남는 것이 달라집니다.
:::

:::counterexample[가장 적은 걸음 수의 경로가 아닌 $\operatorname{LE}(\omega)$]
같은 세 점 회로망에서 값이 $a, u, b$인 경로는 이미 단순 경로이므로 지울 것이 없습니다. 그런데 $a$에서 $b$로는 한 걸음에 갈 수 있습니다. 고리 지우기는 실제로 걸은 걸음 가운데 일부를 남길 뿐이고 지름길을 찾지 않습니다.
:::

## 확인 질문

:::check[(4)에서 $\ell_k$ 가 $y_{k+1}$ 을 지나도 되는가?]
됩니다. 지나면 안 되는 것은 앞의 점 $y_0, \dots, y_{k-1}$뿐입니다. 예시의 $\ell_0 = (a, u, a)$는 $\gamma$의 마지막 점 $u$를 지납니다. 나중 점을 미리 지나갔더라도 $a$로 돌아왔다면 그 방문은 $a$의 마지막 방문보다 앞이라 함께 지워집니다.
:::

:::check[앞의 점을 지나는 조각을 끼워 넣으면 무엇이 어긋나는가?]
$\gamma$의 값이 $a, b$이고 $\ell_0 = (a)$, $\ell_1 = (b, a, b)$로 두었다고 합시다. 이으면 $a, b, a, b$입니다. 이 경로에서 $a$의 마지막 방문은 시각 $2$이므로 $t_0 = 2$이고, 쪼개면 $\ell_0 = (a, b, a)$, $\ell_1 = (b)$입니다. 고리를 지운 결과는 같은 $a, b$이지만 같은 경로를 만드는 열이 둘이 됩니다. 앞의 점을 지나지 않는다는 조건이 쪼갬을 하나로 만듭니다.
:::

:::check[$\omega$ 가 집합 $D$ 의 점만 지나다가 마지막 걸음에 처음으로 $D$ 를 벗어나면 $\operatorname{LE}(\omega)$ 는 어떤가?]
$\operatorname{LE}(\omega)$도 마지막 점만 $D$ 밖에 있습니다. $k < m$이면 $t_k < n$이므로 $\omega(t_k) \in D$이고, 마지막 값은 $\omega(n)$입니다. 이때 $\omega(0) \in D$라면 처음과 끝이 다르므로 $m \ge 1$입니다.
:::
