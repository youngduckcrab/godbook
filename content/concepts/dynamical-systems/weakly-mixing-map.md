---
title: 약한 섞임 보측변환
title_en: Weakly Mixing Measure-Preserving Maps
aliases: [약한 섞임, 약하게 섞이는 변환, 약한 혼합, weak mixing, weakly mixing, weakly mixing map, weakly mixing transformation]
kind: definition
field: dynamical-systems
msc: ["37A25", "37A05"]
level: undergrad
summary: "k 걸음 뒤의 상관과 확률의 곱의 차를 절댓값으로 바꾸어 평균했을 때 0 으로 가는 보측변환을 약한 섞임이라 정의한다. 밀도가 0 인 걸음들을 빼면 상관이 곱으로 수렴한다는 것과 같고, 섞임과 에르고딕 사이에 놓이며, 반복해도 약한 섞임이고 간단한 집합에서만 확인해도 됨을 증명한다."
requires: [measure-preserving-map, measure-preserving-map-examples, ergodic-map, mixing-map, multiplication-by-b-is-mixing, zero-density-lemma, set-algebra-probability, set-algebra-probability-from-a-measure-space, ergodic-map-examples, iterates-of-a-map, limit-of-sum-and-product]
sources:
  - ref: shi-ergodic-theory-notes
    loc: "Week 5 의 정의와 Theorem 5.1 (p.10)"
    checked: original
    note: "약한 섞임을 이 항목과 같은 평균으로 정의한다(두 집합의 자리만 바뀌어 있다). Theorem 5.1 은 (1)의 (a), (b), (d)가 모든 두 집합에서 성립하는 것이 서로 같다고 말하고, 밀도가 0 인 집합에 관한 보조정리에 기대어 증명한다고 적는다. 이 항목은 두 집합을 고정하고 같은 말임을 보이며 (c)를 더한다."
  - ref: shi-ergodic-theory-notes
    loc: "Week 5, Lemma 5.4 (p.11)"
    checked: original
    note: "σ-대수를 생성하는 반집합대수의 원소에서만 차의 평균을 확인하면 된다고 증명 없이 적는다. (4)는 집합대수의 원소를 안에서 채우는 집합들로 바꾸어 적은 것이다."
  - ref: ryzhikov-ergodic-transformations
    loc: "1절 Introduction (pp.2–3, 5–6), 4절의 성질 1, 4 와 Theorem 4.1 (pp.13–15)"
    checked: original
    note: "출처는 역이 있는 변환에서, 어떤 정해진 번호의 열을 따라 모든 두 집합의 상관이 곱으로 수렴하는 것을 약한 섞임의 정의로 삼는다. 이 항목의 정의는 출처의 성질 4 이고, Theorem 4.1 이 둘이 같다고 말한다. 이 항목은 출처의 정의를 쓰지 않는다. 약한 섞임이지만 섞임이 아닌 변환을 만드는 길을 5–6쪽에서 설명한다. 3쪽은 약한 섞임이면 정해진 번호의 열을 따라 집합이 확률이 양수인 집합들과 결국 만난다고 적고, 짧은 구간이 멀리 떨어진 두 구간과 동시에 만나지 못하는 회전을 약한 섞임이 아닌 예로 든다. (3)의 (ii), 예시 '짧은 구간 하나가 멀리 떨어진 두 구간을 동시에 만나기'와 같은 발상이다. 14–15쪽은 상관의 평균과 제곱의 평균에서 차의 절댓값의 평균을 얻으며, (1)의 (c)에서 (b)를 거쳐 (a)로 가는 길이다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "부록 C, Definition C.11 과 Exercise C.12 (p.229)"
    checked: original
    note: "약한 섞임을 같은 평균으로 정의하고, 섞임이면 약한 섞임인 것은 수렴하는 수열의 평균이 수렴하기 때문이라고 적으며, 약한 섞임이면 에르고딕인 것은 연습문제로 둔다."
  - ref: planetmath-ergodic-theory
    loc: "mixing, 37A25-Mixing.tex:52–58"
    checked: original
    note: "같은 정의를 적고, 섞임이면 약한 섞임이고 약한 섞임이면 에르고딕이라고 증명 없이 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합대수 확률공간은 [[set-algebra-probability|집합대수와 그 위의 확률]], 보측변환과 $T^{-k}(A)$는 [[measure-preserving-map|보측변환]], 에르고딕과 상관은 [[ergodic-map|에르고딕 보측변환]], 섞임은 [[mixing-map|섞임 보측변환]]의 것이다. 밀도가 $0$인 집합과 "$J$ 밖에서 $L$로 수렴한다"는 [[zero-density-lemma|밀도 0 보조정리]]의 것이고, 반복 $T^m$과 항등함수 $i_X$는 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이다. 아래에서 $(X, \mathcal{A}, \mu)$는 집합대수 확률공간이고 $T : X \to X$는 그 보측변환이다.

**약한 섞임.** $T$가 **약한 섞임**(weakly mixing)인 것은 정확히 $\mathcal{A}$의 모든 원소 $A$, $B$에서
$$
\begin{aligned}
&\lim_{n \to \infty} \frac{1}{n} \sum_{k=0}^{n-1} \bigl| \mu(A \cap T^{-k}(B)) \\
&\qquad\qquad - \mu(A)\,\mu(B) \bigr| = 0
\end{aligned}
$$
일 때이다.

다음이 성립한다. (1), (4)에서는 $T$가 약한 섞임이라고 가정하지 않는다.

1. (한 쌍의 집합에서 같은 말) $A, B \in \mathcal{A}$를 고정하고 $0$ 이상인 정수 $k$에 대하여 $x_k = \mu(A \cap T^{-k}(B))$, $L = \mu(A)\,\mu(B)$라 하자. 다음 넷은 서로 같은 말이다.
   - (a) $\frac{1}{n} \sum_{k=0}^{n-1} |x_k - L|$이 $0$으로 수렴한다.
   - (b) $\frac{1}{n} \sum_{k=0}^{n-1} (x_k - L)^2$이 $0$으로 수렴한다.
   - (c) $\frac{1}{n} \sum_{k=0}^{n-1} x_k$는 $L$로, $\frac{1}{n} \sum_{k=0}^{n-1} x_k^2$은 $L^2$으로 수렴한다.
   - (d) 밀도가 $0$인 $J \subseteq \mathbb{N}$이 있어 수열 $(x_k)_{k \ge 1}$이 $J$ 밖에서 $L$로 수렴한다.
2. (섞임과 에르고딕 사이)
   - (i) $T$가 섞임이면 $T$는 약한 섞임이다.
   - (ii) $T$가 약한 섞임이면 $T$는 에르고딕이다.
3. (약한 섞임이면) $T$가 약한 섞임이라 하자.
   - (i) 모든 자연수 $m$에서 $T^m$은 약한 섞임이다. 따라서 $T^m$은 에르고딕이다.
   - (ii) (여러 쌍을 한꺼번에) $N$이 자연수이고 $1 \le i \le N$인 정수 $i$마다 $A_i, B_i \in \mathcal{A}$가 정해져 있다고 하자. 밀도가 $0$인 $J \subseteq \mathbb{N}$ 하나가 있어, 모든 $i$에서 $\mu(A_i \cap T^{-k}(B_i))$가 $J$ 밖에서 $\mu(A_i)\,\mu(B_i)$로 수렴한다. 따라서 모든 $i$에서 $\mu(A_i) > 0$, $\mu(B_i) > 0$이면, 모든 $i$에서 한꺼번에 $\mu(A_i \cap T^{-k}(B_i)) > 0$인 자연수 $k$가 무한히 많다.
4. (적은 집합으로 하는 판정) $\mathcal{G} \subseteq \mathcal{A}$이고, 모든 $A \in \mathcal{A}$와 모든 양의 실수 $\varepsilon$에 대하여 $A$에 포함되는 $\mathcal{G}$의 서로소인 유한 개의 원소로서 확률의 합이 $\mu(A) - \varepsilon$보다 큰 것들이 있다고 하자. $\mathcal{G}$의 모든 원소 $A$, $B$에서 (1)의 (a)가 성립하면 $T$는 약한 섞임이다. $\mathcal{A}$의 모든 원소가 $\mathcal{G}$의 서로소인 유한 개의 원소의 합집합이면 $\mathcal{G}$는 첫 조건을 만족한다.
5. (약한 섞임이 아닌 경우) $T^m = i_X$인 자연수 $m$이 있고 $0 < \mu(A) < 1$인 $A \in \mathcal{A}$가 있으면 $T$는 약한 섞임이 아니다.
6. (확률이 $0$과 $1$뿐인 경우) $\mathcal{A}$의 모든 원소의 확률이 $0$이거나 $1$이면 $(X, \mathcal{A}, \mu)$의 모든 보측변환은 약한 섞임이다.
:::

:::english
Set-algebra probability spaces, measure-preserving maps and $T^{-k}(A)$, ergodic maps and correlations, and mixing maps are as defined earlier on this site. Sets of density zero and convergence to $L$ outside $J$ are as in the zero density lemma, and the iterates $T^m$ and the identity map $i_X$ as in the entry on iterates of a map. Below, $(X, \mathcal{A}, \mu)$ is a set-algebra probability space and $T : X \to X$ is a measure-preserving map of it.

**Weakly mixing.** $T$ is **weakly mixing** if and only if, for all $A, B \in \mathcal{A}$,
$$
\begin{aligned}
&\lim_{n \to \infty} \frac{1}{n} \sum_{k=0}^{n-1} \bigl| \mu(A \cap T^{-k}(B)) \\
&\qquad\qquad - \mu(A)\,\mu(B) \bigr| = 0.
\end{aligned}
$$

The following hold. In (1) and (4), $T$ is not assumed to be weakly mixing.

1. (Equivalent conditions for one pair of sets) Fix $A, B \in \mathcal{A}$, and for integers $k \ge 0$ put $x_k = \mu(A \cap T^{-k}(B))$; let $L = \mu(A)\,\mu(B)$. The following four are equivalent.
   - (a) $\frac{1}{n} \sum_{k=0}^{n-1} |x_k - L|$ converges to $0$.
   - (b) $\frac{1}{n} \sum_{k=0}^{n-1} (x_k - L)^2$ converges to $0$.
   - (c) $\frac{1}{n} \sum_{k=0}^{n-1} x_k$ converges to $L$ and $\frac{1}{n} \sum_{k=0}^{n-1} x_k^2$ converges to $L^2$.
   - (d) There is a $J \subseteq \mathbb{N}$ of density zero such that the sequence $(x_k)_{k \ge 1}$ converges to $L$ outside $J$.
2. (Between mixing and ergodic)
   - (i) If $T$ is mixing, then $T$ is weakly mixing.
   - (ii) If $T$ is weakly mixing, then $T$ is ergodic.
3. (Consequences) Let $T$ be weakly mixing.
   - (i) $T^m$ is weakly mixing for every natural number $m$. Hence $T^m$ is ergodic.
   - (ii) (Several pairs at once) Let $N$ be a natural number and let $A_i, B_i \in \mathcal{A}$ be given for each integer $i$ with $1 \le i \le N$. There is a single $J \subseteq \mathbb{N}$ of density zero such that, for every $i$, $\mu(A_i \cap T^{-k}(B_i))$ converges to $\mu(A_i)\,\mu(B_i)$ outside $J$. Hence, if $\mu(A_i) > 0$ and $\mu(B_i) > 0$ for every $i$, there are infinitely many natural numbers $k$ such that $\mu(A_i \cap T^{-k}(B_i)) > 0$ for all $i$ simultaneously.
4. (Checking on fewer sets) Let $\mathcal{G} \subseteq \mathcal{A}$ be such that for every $A \in \mathcal{A}$ and every positive real number $\varepsilon$ there are finitely many pairwise disjoint elements of $\mathcal{G}$ contained in $A$ whose probabilities have sum greater than $\mu(A) - \varepsilon$. If (a) of (1) holds for all $A, B \in \mathcal{G}$, then $T$ is weakly mixing. If every element of $\mathcal{A}$ is a union of finitely many pairwise disjoint elements of $\mathcal{G}$, then $\mathcal{G}$ satisfies the first condition.
5. (Maps that are not weakly mixing) If there are a natural number $m$ with $T^m = i_X$ and an $A \in \mathcal{A}$ with $0 < \mu(A) < 1$, then $T$ is not weakly mixing.
6. (When all probabilities are $0$ or $1$) If every element of $\mathcal{A}$ has probability $0$ or $1$, then every measure-preserving map of $(X, \mathcal{A}, \mu)$ is weakly mixing.
:::

## 직관

에르고딕은 상관 $\mu(A \cap T^{-k}(B))$의 평균이 $\mu(A)\,\mu(B)$로 간다는 것입니다. 상관이 곱보다 클 때와 작을 때가 엇갈려 지워져도 됩니다. 섞임은 지워지는 것에 기대지 않고 상관 자신이 곱으로 가라고 요구합니다. 약한 섞임은 그 사이입니다. 곱과의 차에 절댓값을 씌운 다음 평균하므로, 넘친 것과 모자란 것이 서로 지울 수 없습니다. 그러나 평균이므로 드물게 크게 어긋나는 걸음은 눈감아 줍니다.

"드물게"의 뜻을 정확히 적은 것이 (1)의 (d)입니다. 예외인 걸음의 집합은 끝없이 많아도 되지만, 처음 $n$걸음 가운데 예외의 비율은 $0$으로 갑니다. 커피에 우유를 넣고 저을 때, 잔을 들여다보는 거의 모든 순간에 우유가 고르게 퍼져 보이면 약한 섞임이고, 어느 때부터는 언제 보아도 그러면 섞임입니다.

(1)의 (c)는 계산에 편합니다. 절댓값을 다루지 않고 상관과 그 제곱의 평균 두 가지만 보면 됩니다. 상관의 평균은 에르고딕성이 말해 주므로, 약한 섞임에서 새로 필요한 것은 제곱의 평균입니다.

약한 섞임이지만 섞임이 아닌 보측변환이 있다는 것이 측도공간에서 알려져 있습니다. 이 강의에는 그 예를 싣지 않습니다.

## 성질의 증명

:::idea
고정한 $A$, $B$에서 상관은 $0$과 $1$ 사이의 실수로 된 수열일 뿐이므로, (1)은 밀도 $0$ 보조정리를 옮겨 적은 것이다. 나머지는 (a)의 평균을 삼각부등식으로 다룬다.
:::

:::hint
(3)의 (i)에서 $T^m$의 처음 $n$걸음은 $T$의 처음 $mn$걸음 가운데 일부이다. $0$ 이상인 항을 몇 개 버리면 합은 어떻게 되는가?
:::

:::hint
(3)의 (ii)에서 $N$개의 차의 절댓값을 더한 수열 하나를 생각하라.
:::

:::proof
[[zero-density-lemma|밀도 0 보조정리]]의 번호는 "밀도의 (n)"으로, [[set-algebra-probability|집합대수와 그 위의 확률]]의 번호는 "확률의 (n)"으로 인용한다.

**(1)** 확률은 $0$ 이상 $1$ 이하이므로 모든 $k$에서 $0 \le x_k \le 1$이고 $0 \le L \le 1$이다. 수열 $(x_k)_{k \ge 1}$에 밀도의 (3)을 쓰면, 평균을 $\frac{1}{n} \sum_{k=1}^{n}$으로 바꾼 (a), (b), (c)와 (d)는 서로 같은 말이다. $|x_k - L|$, $(x_k - L)^2$, $x_k$, $x_k^2$을 $k$번째 항으로 하는 네 수열은 모두 유계이므로, 밀도의 (5)에 의해 평균을 $\frac{1}{n} \sum_{k=0}^{n-1}$로 바꾸어도 된다.

**(2)** (i) $T$가 섞임이면 $(x_k)_{k \ge 1}$은 $L$로 수렴하므로 $J = \emptyset$으로 (1)의 (d)가 성립한다. (ii) (1)의 (a)이면 (c)이고, (c)의 앞부분이 에르고딕의 정의이다.

**(3)** (i) $T^m$은 보측변환이고([[measure-preserving-map|보측변환]]의 (1)의 (ii)) $(T^m)^k = T^{mk}$이다([[iterates-of-a-map|함수의 반복과 궤도]]의 (1)). $A, B \in \mathcal{A}$이고 $x_k$, $L$이 (1)의 것이면
$$
\begin{aligned}
&\frac{1}{n} \sum_{k=0}^{n-1} |x_{mk} - L| \\
&\quad \le m \cdot \frac{1}{mn} \sum_{j=0}^{mn-1} |x_j - L|
\end{aligned}
$$
이다. 왼쪽의 합은 오른쪽의 합에서 $m$의 배수가 아닌 $j$의 항을 버린 것이기 때문이다. $T$가 약한 섞임이고 $mn \ge n$이므로 오른쪽은 $n$이 커질 때 $0$으로 수렴한다. 둘째 문장은 (2)의 (ii)이다.

(ii) $L_i = \mu(A_i)\,\mu(B_i)$이고
$$
a_k = \sum_{i=1}^{N} |\mu(A_i \cap T^{-k}(B_i)) - L_i|
$$
라 하자. $0 \le a_k \le N$이고, $\frac{1}{n} \sum_{k=0}^{n-1} a_k$는 $0$으로 수렴하는 수열 $N$개의 합이므로 $0$으로 수렴한다([[limit-of-sum-and-product|극한의 사칙연산]]의 (1)). 밀도의 (5)와 (2)에 의해, 밀도가 $0$인 $J \subseteq \mathbb{N}$이 있어 $(a_k)_{k \ge 1}$이 $J$ 밖에서 $0$으로 수렴한다. $i$마다 $|\mu(A_i \cap T^{-k}(B_i)) - L_i| \le a_k$이므로 첫 문장이 나온다.

이제 모든 $L_i$가 양수라 하고, 그 가운데 가장 작은 것을 $\ell$이라 하자. 자연수 $K$가 있어 $k \ge K$이고 $k \notin J$이면 $a_k \le \tfrac{\ell}{2}$이다. 그런 $k$에서는 모든 $i$에서 $\mu(A_i \cap T^{-k}(B_i)) \ge L_i - \tfrac{\ell}{2} > 0$이다. 밀도의 (1)의 (iv)에 의해 모든 자연수 $K'$에 대하여 $K$와 $K'$ 이상이면서 $J$에 들지 않는 자연수가 있으므로, 그런 $k$는 무한히 많다.

**(4)** $A, B \in \mathcal{A}$이고 $\varepsilon > 0$이라 하자. 가정에 의해 $\mathcal{G}$의 서로소인 원소 $A_i$($i \in I$)와 $\mathcal{G}$의 서로소인 원소 $B_j$($j \in I'$)가 있어, $I$, $I'$은 유한집합이고 $A' = \bigcup_{i \in I} A_i \subseteq A$, $B' = \bigcup_{j \in I'} B_j \subseteq B$이며 $\mu(A') > \mu(A) - \varepsilon$, $\mu(B') > \mu(B) - \varepsilon$이다. $\mu(A - A') < \varepsilon$이고 $\mu(B - B') < \varepsilon$이므로 [[mixing-map|섞임 보측변환]]의 (1)에 의해, $A$, $B$를 $A'$, $B'$으로 바꿀 때 상관과 확률의 곱은 모든 $k$에서 저마다 $2\varepsilon$보다 적게 바뀐다. 또 $A' \cap T^{-k}(B')$은 서로소인 집합 $A_i \cap T^{-k}(B_j)$들의 합집합이므로 확률의 (2)의 (ii)와 삼각부등식에 의해
$$
\begin{aligned}
&|\mu(A \cap T^{-k}(B)) - \mu(A)\,\mu(B)| \\
&\quad \le 4\varepsilon + \sum_{(i, j) \in I \times I'} \bigl| \mu(A_i \cap T^{-k}(B_j)) \\
&\qquad\qquad\qquad - \mu(A_i)\,\mu(B_j) \bigr|
\end{aligned}
$$
이다. $0 \le k < n$에서 평균하면, 오른쪽 둘째 항의 평균은 $0$으로 수렴하는 수열 유한 개의 합이므로 충분히 큰 모든 $n$에서 $\varepsilon$보다 작다. 그때 왼쪽의 평균은 $5\varepsilon$보다 작다. $\varepsilon$은 임의의 양수이므로 (1)의 (a)가 성립한다. 마지막 문장은 $A$를 이루는 원소들을 그대로 쓰면 확률의 합이 $\mu(A)$라는 것이다.

**(5)** $T$가 약한 섞임이면 (3)의 (i)에 의해 $i_X = T^m$은 에르고딕이다. $i_X^{-1}(A) = A$이므로 [[ergodic-map|에르고딕 보측변환]]의 (4)의 (iii)에 의해 $\mu(A)$는 $0$이거나 $1$이어야 한다. 이것은 $0 < \mu(A) < 1$과 어긋난다.

**(6)** 섞임 보측변환의 (6)과 (2)의 (i)에서 나온다.
:::

## 예시와 반례

:::example[짧은 구간 하나가 멀리 떨어진 두 구간을 동시에 만나기]
$T_2$가 [[measure-preserving-map-examples|보측변환의 예]]의 $2$배 사상이고 $A = [0, \tfrac{1}{8})$, $B_1 = [0, \tfrac{1}{4})$, $B_2 = [\tfrac{3}{4}, 1)$이라 합시다. $T_2$는 섞임이므로([[multiplication-by-b-is-mixing|b배 사상은 섞임]]의 (3)) (2)의 (i)에 의해 약한 섞임입니다. (3)의 (ii)에 의해 $A$의 점 가운데 $B_1$로 가는 것과 $B_2$로 가는 것이 모두 양의 확률로 있는 걸음 $k$가 무한히 많습니다.

이 경우에는 어느 걸음부터인지도 알 수 있습니다. $x \in A$이면 $T_2(x) < \tfrac{1}{4}$이고 $T_2^2(x) < \tfrac{1}{2}$이므로 $k \le 2$에서는 $A$의 점이 $B_2$에 닿지 않습니다. $k \ge 3$이면 b배 사상의 섞임의 (1)에 의해 두 상관이 모두 정확히 $\tfrac{1}{8} \cdot \tfrac{1}{4} = \tfrac{1}{32}$입니다. 길이 $\tfrac{1}{8}$이던 구간이 세 걸음 만에 단위구간 전체로 늘어납니다.
:::

:::counterexample[세 점을 도는 변환]
$X = \{0, 1, 2\}$에 고른 확률 $P$를 주고([[set-algebra-probability-from-a-measure-space|집합대수 확률공간과 측도공간의 일치]]의 (6)) $T$가 $0$을 $1$로, $1$을 $2$로, $2$를 $0$으로 보낸다고 합시다. $X$ 전체가 한 점의 궤도이므로 $T$는 에르고딕입니다([[ergodic-map-examples|에르고딕인 보측변환과 아닌 보측변환]]의 (1)의 (iii)). 그러나 $T^3 = i_X$이고 $P(\{0\}) = \tfrac{1}{3}$이므로 (5)에 의해 약한 섞임이 아닙니다.

$A = B = \{0\}$에서 직접 보면 상관은 $k$가 $3$의 배수일 때 $\tfrac{1}{3}$, 나머지에서 $0$입니다. 평균은 $\tfrac{1}{9} = P(A)\,P(B)$로 가지만, 차의 절댓값은 $\tfrac{2}{9}$, $\tfrac{1}{9}$, $\tfrac{1}{9}$을 되풀이하므로 평균이 $\tfrac{4}{27}$로 갑니다. 상관의 제곱의 평균은 $\tfrac{1}{27}$로 가고, 이것은 $\bigl(\tfrac{1}{9}\bigr)^2 = \tfrac{1}{81}$이 아닙니다. (1)의 (c)에서 제곱에 관한 조건이 깨집니다.
:::

## 확인 질문

:::check[$T$가 보측변환이고 $T^2$이 약한 섞임이면 $T$도 약한 섞임인가?]
그렇습니다. $A, B \in \mathcal{A}$이고 $x_k$, $L$이 (1)의 것이라 합시다. 짝수 $k = 2j$의 $x_k$는 $T^2$의 $j$걸음 뒤의 $A$와 $B$의 상관이고, 홀수 $k = 2j + 1$의 $x_k$는 $T^{-(2j+1)}(B) = T^{-2j}(T^{-1}(B))$이므로 $T^2$의 $j$걸음 뒤의 $A$와 $T^{-1}(B)$의 상관입니다. $\mu(T^{-1}(B)) = \mu(B)$이므로 두 경우의 곱은 모두 $L$입니다. $n$보다 작은 짝수와 홀수는 저마다 $n$개 이하이므로
$$
\begin{aligned}
&\frac{1}{n} \sum_{k=0}^{n-1} |x_k - L| \\
&\quad \le \frac{1}{n} \sum_{j=0}^{n-1} |x_{2j} - L| \\
&\qquad + \frac{1}{n} \sum_{j=0}^{n-1} |x_{2j+1} - L|
\end{aligned}
$$
이고, 오른쪽의 두 평균은 $T^2$이 약한 섞임이므로 $0$으로 갑니다. 에르고딕에서도 $T^2$이 에르고딕이면 $T$가 에르고딕이지만, 거꾸로는 성립하지 않을 수 있습니다. 약한 섞임에서는 (3)의 (i)에 의해 두 방향이 모두 성립합니다.
:::

:::check[전단사 $T$와 그 역함수 $S$가 모두 보측변환이고 $T$가 약한 섞임이면 $S$도 약한 섞임인가?]
그렇습니다. $S^{-k}(B) = T^k(B)$이고, $T^k$이 전단사이므로 $T^{-k}(A \cap T^k(B)) = T^{-k}(A) \cap B$입니다. $T^k$이 확률을 보존하므로 $\mu(A \cap S^{-k}(B)) = \mu(B \cap T^{-k}(A))$입니다. 곧 $S$의 $A$와 $B$의 상관은 $T$의 $B$와 $A$의 상관과 같은 수열이고, 확률의 곱도 같습니다. 정의가 모든 두 집합에 대한 것이므로 $S$도 약한 섞임입니다.
:::
