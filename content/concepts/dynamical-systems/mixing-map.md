---
title: 섞임 보측변환
title_en: Mixing Measure-Preserving Maps
aliases: [섞임, 강한 섞임, 섞임 변환, mixing, strong mixing, mixing map, strongly mixing transformation]
kind: definition
field: dynamical-systems
msc: ["37A25", "37A05"]
level: undergrad
summary: "A 의 점이 k 번 옮긴 뒤 B 에 드는 확률이, 평균하지 않아도 k 가 커질 때 A 와 B 의 확률의 곱으로 가는 보측변환을 섞임이라 정의한다. 섞임이면 에르고딕이고, 간단한 집합이나 가까운 집합에서만 확인해도 된다는 것을 증명하며, 회전은 섞임이 아님을 보인다."
requires: [measure-preserving-map, measure-preserving-map-examples, ergodic-map, set-algebra-probability, set-algebra-probability-from-a-measure-space, simple-functions-on-a-set-algebra, algebra-of-intervals-in-unit-interval, iterates-of-a-map, dense-orbits-of-irrational-rotations, ergodicity-of-circle-rotation, sqrt2-is-irrational, rational-and-irrational-numbers, floor-function, limit-of-sum-and-product]
sources:
  - ref: planetmath-ergodic-theory
    loc: "mixing, 37A25-Mixing.tex:52–58"
    checked: original
    note: "섞임을 이 항목과 같은 극한으로 정의한다(두 집합의 자리만 바뀌어 있다). 섞임이면 약하게 섞이고 약하게 섞이면 에르고딕이라고 증명 없이 적는다. (3)의 (i)은 그 사이의 단계를 거치지 않고 바로 증명한다."
  - ref: ryzhikov-ergodic-transformations
    loc: "1절 Introduction (pp.2–4)"
    checked: original
    note: "출처는 역이 있는 변환에서 μ(TⁱA ∩ B) 의 극한으로 섞임을 정의하고, 베르누이 시프트에서는 기둥집합에서만 확인하면 충분하다고 적는다. (4)는 그런 확인이 충분한 조건을 집합대수에서 증명한 것이다. 회전에서 짧은 구간이 멀리 떨어진 두 구간과 동시에 만날 수 없으므로 섞이지 않는다고 말한다(3쪽). (5)의 (ii)는 길이가 1/2 인 구간에서 상관을 식으로 구해 보인다. 3쪽은 T A = A 이면 상관의 극한에서 μ(A) = μ(A)² 이 나온다는 셈으로 약한 섞임에서 에르고딕을 끌어내며, 역상이 자기 자신인 집합의 확률을 묻는 확인 질문의 풀이와 같은 셈이다. 4쪽은 섞임이 모든 L² 함수 f, g 에서 상관의 적분이 적분의 곱으로 가는 것과 같다고 적는다. (2)는 단순함수에서 말한 것이다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "부록 C, Definition C.11 (p.229), 그 뒤의 무리수 회전에 관한 문장과 Proposition C.13 의 증명 (p.230)"
    checked: original
    note: "섞임을 같은 극한으로 정의하고, k 가 크면 두 사건이 독립에 가까워진다는 뜻이라고 풀이한다. 무리수 회전은 에르고딕이지만 약하게 섞이지도 않으며, 작은 구간에서 상관의 극한이 없을 수 있다고 적는다. 예시 '무리수 회전에서 오르내리는 상관'이 같은 현상을 수로 보인다. Proposition C.13 의 증명은 섞임을 σ-대수를 생성하는 집합들에서만 확인하면 충분하다는 것을 다른 책에서 가져다 쓰며, (4)와 같은 발상이다."
  - ref: shi-ergodic-theory-notes
    loc: "Week 5 첫머리 (p.10), Lemma 5.4 (p.11)"
    checked: original
    note: "에르고딕, 약한 섞임, 섞임을 상관의 평균, 차의 절댓값의 평균, 상관의 극한으로 나란히 정의한다. Lemma 5.4 는 약한 섞임의 조건을 σ-대수를 생성하는 반대수에서만 확인하면 충분하다는 것으로, (4)와 같은 발상이다. 증명은 적지 않는다."
  - ref: kocsard-ergodic-theory
    loc: "8절 Theorem 8.1 (pp.43–44), Exercise 8.2 (p.45)"
    checked: original
    note: "Exercise 8.2 는 상관의 평균이 확률의 곱으로 가는 것을 σ-대수를 생성하는 집합대수에서만 확인하면 에르고딕이라는 연습문제이다. (4)는 평균을 취하지 않은 상관에서 같은 종류의 판정을 한다. Theorem 8.1 의 (5)는 에르고딕을 함수의 상관의 평균으로 쓴 것이고, (2)는 섞임을 단순함수의 상관으로 쓴 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합대수 확률공간은 [[set-algebra-probability|집합대수와 그 위의 확률]], 보측변환과 $T^{-k}(A)$는 [[measure-preserving-map|보측변환]], 에르고딕과 상관은 [[ergodic-map|에르고딕 보측변환]], 단순함수와 $\int f\,d\mu$, $\langle f, g \rangle$는 [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 것이다. 반복 $T^k$과 항등함수 $T^0 = i_X$는 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이다. 아래에서 $(X, \mathcal{A}, \mu)$는 집합대수 확률공간이고 $T : X \to X$는 그 보측변환이며, $k$는 $0$ 이상인 정수이다. $\mathcal{A}$의 원소 $A$, $A'$에 대하여
$$
A \mathbin{\triangle} A' = (A - A') \cup (A' - A)
$$
로 쓴다. 이것은 $\mathcal{A}$의 원소이다.

**섞임.** $T$가 **섞임**(mixing)인 것은 정확히 $\mathcal{A}$의 모든 원소 $A$, $B$에서
$$
\lim_{k \to \infty} \mu(A \cap T^{-k}(B)) = \mu(A)\,\mu(B)
$$
일 때이다.

다음이 성립한다. (1)에서는 $T$가 섞임이라고 가정하지 않는다.

1. (가까운 집합의 상관) $A$, $A'$, $B$, $B'$이 $\mathcal{A}$의 원소이고 $\eta = \mu(A \mathbin{\triangle} A') + \mu(B \mathbin{\triangle} B')$이면 모든 $k$에서
   $$
   \begin{aligned}
   &|\mu(A \cap T^{-k}(B)) \\
   &\qquad - \mu(A' \cap T^{-k}(B'))| \le \eta, \\
   &|\mu(A)\,\mu(B) - \mu(A')\,\mu(B')| \le \eta
   \end{aligned}
   $$
   이다.
2. (단순함수로 쓰기) $T$가 섞임인 것은 정확히, 모든 단순함수 $f$, $g$에서 $\langle f \circ T^k, g \rangle$가 $k$가 커질 때 $\int f\,d\mu \int g\,d\mu$로 수렴할 때이다.
3. (섞임이면) $T$가 섞임이라 하자.
   - (i) $T$는 에르고딕이다.
   - (ii) 모든 자연수 $m$에서 $T^m$은 섞임이다.
   - (iii) $\mu(A) > 0$이고 $\mu(B) > 0$이면 자연수 $K$가 있어 $K$ 이상인 모든 정수 $k$에서 $\mu(A \cap T^{-k}(B)) > 0$이다.
4. (적은 집합으로 하는 판정)
   - (i) (가까운 집합들) $\mathcal{A}' \subseteq \mathcal{A}$이고, 모든 $A \in \mathcal{A}$와 모든 양의 실수 $\varepsilon$에 대하여 $\mu(A \mathbin{\triangle} A') < \varepsilon$인 $A' \in \mathcal{A}'$이 있다고 하자. $\mathcal{A}'$의 모든 원소 $A$, $B$에서 $\mu(A \cap T^{-k}(B))$가 $\mu(A)\,\mu(B)$로 수렴하면 $T$는 섞임이다.
   - (ii) (안에서 채우는 집합들) $\mathcal{G} \subseteq \mathcal{A}$이고, 모든 $A \in \mathcal{A}$와 모든 양의 실수 $\varepsilon$에 대하여 $A$에 포함되는 $\mathcal{G}$의 서로소인 유한 개의 원소로서 확률의 합이 $\mu(A) - \varepsilon$보다 큰 것들이 있다고 하자. $\mathcal{G}$의 모든 원소 $A$, $B$에서 $\mu(A \cap T^{-k}(B))$가 $\mu(A)\,\mu(B)$로 수렴하면 $T$는 섞임이다.
   - (iii) (서로소인 합집합) $\mathcal{G} \subseteq \mathcal{A}$이고 $\mathcal{A}$의 모든 원소가 $\mathcal{G}$의 서로소인 유한 개의 원소의 합집합이면 $\mathcal{G}$는 (ii)의 첫 조건을 만족한다.
5. (섞임이 아닌 것)
   - (i) $T^m = i_X$인 자연수 $m$이 있고 $0 < \mu(A) < 1$인 $A \in \mathcal{A}$가 있으면 $T$는 섞임이 아니다.
   - (ii) $\alpha$가 실수이고 $R_\alpha$가 [[measure-preserving-map-examples|보측변환의 예]]의 단위구간의 회전, $\lambda$가 [[algebra-of-intervals-in-unit-interval|구간들의 집합대수]]의 길이라 하자. $A = [0, \tfrac{1}{2})$이면 모든 $k$에서
     $$
     \begin{aligned}
     &\lambda(A \cap R_\alpha^{-k}(A)) \\
     &\qquad = \Bigl| \tfrac{1}{2} - \bigl(k\alpha - \lfloor k\alpha \rfloor\bigr) \Bigr|
     \end{aligned}
     $$
     이다. 어떤 실수 $\alpha$에서도 $R_\alpha$는 섞임이 아니다.
6. (확률이 $0$과 $1$뿐인 경우) $\mathcal{A}$의 모든 원소의 확률이 $0$이거나 $1$이면 $(X, \mathcal{A}, \mu)$의 모든 보측변환은 섞임이다.
:::

:::english
Set-algebra probability spaces, measure-preserving maps and $T^{-k}(A)$, ergodic maps and correlations, simple functions with $\int f\,d\mu$ and $\langle f, g \rangle$, and the iterates $T^k$ with the identity map $T^0 = i_X$ are as defined earlier on this site. Below, $(X, \mathcal{A}, \mu)$ is a set-algebra probability space, $T : X \to X$ is a measure-preserving map of it, and $k$ is a nonnegative integer. For $A, A' \in \mathcal{A}$ we write
$$
A \mathbin{\triangle} A' = (A - A') \cup (A' - A).
$$
This is an element of $\mathcal{A}$.

**Mixing.** $T$ is **mixing** if and only if, for all $A, B \in \mathcal{A}$,
$$
\lim_{k \to \infty} \mu(A \cap T^{-k}(B)) = \mu(A)\,\mu(B).
$$

The following hold. In (1), $T$ is not assumed to be mixing.

1. (Correlations of nearby sets) If $A$, $A'$, $B$, $B'$ are elements of $\mathcal{A}$ and $\eta = \mu(A \mathbin{\triangle} A') + \mu(B \mathbin{\triangle} B')$, then for every $k$
   $$
   \begin{aligned}
   &|\mu(A \cap T^{-k}(B)) \\
   &\qquad - \mu(A' \cap T^{-k}(B'))| \le \eta, \\
   &|\mu(A)\,\mu(B) - \mu(A')\,\mu(B')| \le \eta.
   \end{aligned}
   $$
2. (In terms of simple functions) $T$ is mixing if and only if, for all simple functions $f$, $g$, $\langle f \circ T^k, g \rangle$ converges to $\int f\,d\mu \int g\,d\mu$ as $k$ grows.
3. (Consequences) Let $T$ be mixing.
   - (i) $T$ is ergodic.
   - (ii) $T^m$ is mixing for every natural number $m$.
   - (iii) If $\mu(A) > 0$ and $\mu(B) > 0$, then there is a natural number $K$ such that $\mu(A \cap T^{-k}(B)) > 0$ for every integer $k \ge K$.
4. (Checking on fewer sets)
   - (i) (Nearby sets) Let $\mathcal{A}' \subseteq \mathcal{A}$ be such that for every $A \in \mathcal{A}$ and every positive real number $\varepsilon$ there is an $A' \in \mathcal{A}'$ with $\mu(A \mathbin{\triangle} A') < \varepsilon$. If $\mu(A \cap T^{-k}(B))$ converges to $\mu(A)\,\mu(B)$ for all $A, B \in \mathcal{A}'$, then $T$ is mixing.
   - (ii) (Sets that fill from inside) Let $\mathcal{G} \subseteq \mathcal{A}$ be such that for every $A \in \mathcal{A}$ and every positive real number $\varepsilon$ there are finitely many pairwise disjoint elements of $\mathcal{G}$ contained in $A$ whose probabilities have sum greater than $\mu(A) - \varepsilon$. If $\mu(A \cap T^{-k}(B))$ converges to $\mu(A)\,\mu(B)$ for all $A, B \in \mathcal{G}$, then $T$ is mixing.
   - (iii) (Disjoint unions) If $\mathcal{G} \subseteq \mathcal{A}$ and every element of $\mathcal{A}$ is a union of finitely many pairwise disjoint elements of $\mathcal{G}$, then $\mathcal{G}$ satisfies the first condition of (ii).
5. (Maps that are not mixing)
   - (i) If there are a natural number $m$ with $T^m = i_X$ and an $A \in \mathcal{A}$ with $0 < \mu(A) < 1$, then $T$ is not mixing.
   - (ii) Let $\alpha$ be a real number, $R_\alpha$ the rotation of the unit interval, and $\lambda$ the length on the algebra of intervals. If $A = [0, \tfrac{1}{2})$, then for every $k$
     $$
     \begin{aligned}
     &\lambda(A \cap R_\alpha^{-k}(A)) \\
     &\qquad = \Bigl| \tfrac{1}{2} - \bigl(k\alpha - \lfloor k\alpha \rfloor\bigr) \Bigr|.
     \end{aligned}
     $$
     For no real number $\alpha$ is $R_\alpha$ mixing.
6. (When all probabilities are $0$ or $1$) If every element of $\mathcal{A}$ has probability $0$ or $1$, then every measure-preserving map of $(X, \mathcal{A}, \mu)$ is mixing.
:::

## 직관

커피에 우유를 한 숟갈 넣고 젓는다고 해 봅시다. $A$가 처음에 우유가 있던 자리이고 $T$가 한 번 젓는 일이면, $\mu(A \cap T^{-k}(B))$는 $k$번 저은 뒤 $B$ 안에 있는 우유의 양입니다. 섞임은 충분히 저은 뒤에는 언제 보아도 $B$ 안의 우유가 $B$의 크기에 비례하는 양에 가깝다는 뜻입니다. [[ergodic-map|에르고딕]]은 이 양을 시간에 대해 평균했을 때에만 그렇다고 말합니다. 젓지 않고 컵을 돌리기만 하면 우유 덩어리가 모양을 지킨 채 빙빙 돕니다. $B$에 우유가 많을 때와 없을 때가 번갈아 오지만 평균은 고를 수 있습니다. 이것이 무리수 회전이고, (5)의 (ii)가 그 오르내림을 식으로 적은 것입니다.

확률의 말로 하면 "지금 $A$에 있다"와 "$k$번 뒤에 $B$에 있다"는 두 사건의 확률이 $k$가 커질 때 서로 상관없는 사건처럼 곱으로 나뉜다는 것입니다. 처음 자리에 관한 정보가 시간이 지나면 쓸모없어집니다.

정의를 모든 $A$와 $B$에서 확인하기는 어렵습니다. (4)는 확인할 집합을 줄여 줍니다. 근거는 (1) 하나입니다. 집합을 조금 바꾸면 상관도 모든 시각에 한꺼번에 조금만 바뀌므로, 가까운 집합들에서 극한을 알면 나머지에서도 알 수 있습니다. (4)의 (ii)는 $\mathcal{A}$의 원소가 간단한 집합 유한 개로 꼭 나뉘지 않고 안에서 채워지기만 할 때에도 쓸 수 있습니다.

그래프 이론의 [[expander-mixing-lemma|섞임 보조정리]]는 두 점집합 사이의 변의 수에 관한 정리로, 여기서 말하는 섞임과는 다른 것입니다.

## 성질의 증명

:::idea
$\mu(A \cap T^{-k}(B))$는 $A$나 $B$를 확률이 작은 집합만큼 바꾸어도 그만큼만 바뀐다. 이 어림은 $k$에 기대지 않으므로 극한에서 살아남는다. 에르고딕인 것은 수렴하는 수열의 평균이 같은 극한으로 간다는 것이다.
:::

:::hint
(4)의 (i)에서 $\mu(A \cap T^{-k}(B))$와 $\mu(A)\,\mu(B)$ 사이에 $A'$, $B'$으로 만든 두 수를 끼워 넣어라.
:::

:::hint
(5)의 (ii)에서 회전이 섞임이라면 $\lambda(A \cap R_\alpha^{-k}(A))$는 어떤 수로 가야 하는가? $k\alpha - \lfloor k\alpha \rfloor$가 $0$에 아주 가까운 $k$가 얼마나 많은가?
:::

:::proof
[[set-algebra-probability|집합대수와 그 위의 확률]]의 번호는 "확률의 (n)"으로, [[measure-preserving-map|보측변환]]의 번호는 "보측변환의 (n)"으로 인용한다. $A \mathbin{\triangle} A' \in \mathcal{A}$인 것은 확률의 (1)의 (i)에서 나온다. $C, D \in \mathcal{A}$이면 $C \subseteq D \cup (C \mathbin{\triangle} D)$이므로 확률의 (2)의 (iii), (iv)에 의해 $\mu(C) \le \mu(D) + \mu(C \mathbin{\triangle} D)$이고, $C$와 $D$를 바꾸어도 같다. 그러므로
$$
|\mu(C) - \mu(D)| \le \mu(C \mathbin{\triangle} D)
$$
이다.

**(1)** $C = A \cap T^{-k}(B)$, $D = A' \cap T^{-k}(B')$이라 하자. $C$와 $D$ 가운데 하나에만 드는 점은 $A$와 $A'$ 가운데 하나에만 들거나 $T^{-k}(B)$와 $T^{-k}(B')$ 가운데 하나에만 든다. 곧
$$
\begin{aligned}
&C \mathbin{\triangle} D \\
&\quad \subseteq (A \mathbin{\triangle} A') \cup T^{-k}(B \mathbin{\triangle} B')
\end{aligned}
$$
이다. 보측변환의 (1)의 (ii)에 의해 $\mu(T^{-k}(B \mathbin{\triangle} B')) = \mu(B \mathbin{\triangle} B')$이므로 $\mu(C \mathbin{\triangle} D) \le \eta$이고 첫 부등식이 나온다. 확률은 $0$ 이상 $1$ 이하이므로
$$
\begin{aligned}
&|\mu(A)\,\mu(B) - \mu(A')\,\mu(B')| \\
&\quad \le |\mu(A) - \mu(A')|\,\mu(B) \\
&\qquad + \mu(A')\,|\mu(B) - \mu(B')| \\
&\quad \le \eta
\end{aligned}
$$
이다.

**(2)** 모든 단순함수에서 성립하면 $f = \chi_B$, $g = \chi_A$로 두어 섞임을 얻는다. $\chi_B \circ T^k = \chi_{T^{-k}(B)}$이고(보측변환의 (3)) $\langle \chi_{T^{-k}(B)}, \chi_A \rangle = \mu(A \cap T^{-k}(B))$이기 때문이다. 거꾸로 $T$가 섞임이고 $f$, $g$가 단순함수라 하자. $f = \sum_{t} t\,\chi_{\{f = t\}}$, $g = \sum_{s} s\,\chi_{\{g = s\}}$이고 두 합은 유한 합이므로 [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 (3)의 (i)에 의해
$$
\begin{aligned}
&\langle f \circ T^k, g \rangle \\
&\quad = \sum_{s, t} st\,\mu\bigl(\{g = s\} \\
&\qquad\qquad \cap T^{-k}(\{f = t\})\bigr)
\end{aligned}
$$
이다. 오른쪽은 $\sum_{s, t} st\,\mu(\{g = s\})\,\mu(\{f = t\}) = \int f\,d\mu \int g\,d\mu$로 수렴한다([[limit-of-sum-and-product|극한의 사칙연산]]).

**(3)** (i) $A, B \in \mathcal{A}$이고 $x_k = \mu(A \cap T^{-k}(B))$라 하자. $0 \le x_k \le 1$이고 $x_k$는 $L = \mu(A)\,\mu(B)$로 수렴한다. 양의 실수 $\varepsilon$에 대하여 $k \ge K$이면 $|x_k - L| < \varepsilon$인 자연수 $K$를 잡자. $0 \le L \le 1$이므로 나머지 $k$에서는 $|x_k - L| \le 1$이고, 모든 자연수 $n$에서
$$
\begin{aligned}
&\biggl| \frac{1}{n} \sum_{k=0}^{n-1} x_k - L \biggr| \\
&\quad \le \frac{1}{n} \sum_{k=0}^{n-1} |x_k - L| \le \frac{K}{n} + \varepsilon
\end{aligned}
$$
이다. $n \ge \tfrac{K}{\varepsilon}$이면 오른쪽은 $2\varepsilon$ 이하이므로 평균도 $L$로 수렴한다. 이것이 에르고딕의 정의이다.

(ii) $T^m$은 보측변환이고(보측변환의 (1)의 (ii)) $(T^m)^k = T^{mk}$이다([[iterates-of-a-map|함수의 반복과 궤도]]의 (1)). $mk \ge k$이므로 $\mu(A \cap T^{-mk}(B))$는 $k$가 커질 때 $\mu(A)\,\mu(B)$로 수렴한다.

(iii) 극한 $\mu(A)\,\mu(B)$가 양수이므로 충분히 큰 모든 $k$에서 $\mu(A \cap T^{-k}(B)) > \tfrac{1}{2} \mu(A)\,\mu(B) > 0$이다.

**(4)** (i) $A, B \in \mathcal{A}$이고 $\varepsilon > 0$이라 하자. $\mu(A \mathbin{\triangle} A') < \varepsilon$, $\mu(B \mathbin{\triangle} B') < \varepsilon$인 $A', B' \in \mathcal{A}'$을 잡자. (1)에 의해 모든 $k$에서
$$
\begin{aligned}
&|\mu(A \cap T^{-k}(B)) - \mu(A)\,\mu(B)| \\
&\quad \le 4\varepsilon + |\mu(A' \cap T^{-k}(B')) \\
&\qquad\qquad - \mu(A')\,\mu(B')|
\end{aligned}
$$
이다. 가정에 의해 오른쪽의 둘째 항은 충분히 큰 모든 $k$에서 $\varepsilon$보다 작고, 그때 왼쪽은 $5\varepsilon$보다 작다. $\varepsilon$은 임의의 양수이다.

(ii) $\mathcal{G}$의 서로소인 유한 개의 원소의 합집합 전체를 $\mathcal{A}'$이라 하자. $A' = \bigcup_{i \in I} A_i$, $B' = \bigcup_{j \in J} B_j$가 이런 합집합이면 $A' \cap T^{-k}(B')$은 서로소인 집합 $A_i \cap T^{-k}(B_j)$들의 합집합이므로 확률의 (2)의 (ii)에 의해
$$
\begin{aligned}
&\mu(A' \cap T^{-k}(B')) \\
&\quad = \sum_{(i, j) \in I \times J} \mu(A_i \cap T^{-k}(B_j))
\end{aligned}
$$
이고, 이것은 $\sum_{(i, j)} \mu(A_i)\,\mu(B_j) = \mu(A')\,\mu(B')$으로 수렴한다. 또 $A \in \mathcal{A}$이고 $\varepsilon > 0$이면 가정에 의해 $A' \subseteq A$이고 $\mu(A') > \mu(A) - \varepsilon$인 $A' \in \mathcal{A}'$이 있다. 이때 $\mu(A \mathbin{\triangle} A') = \mu(A) - \mu(A') < \varepsilon$이다. 따라서 (i)을 쓸 수 있다.

(iii) $A$를 이루는 원소들을 그대로 쓰면 확률의 합이 $\mu(A)$이다.

**(5)** (i) 모든 자연수 $n$에서 $T^{nm} = (T^m)^n = i_X$이므로 $\mu(A \cap T^{-nm}(A)) = \mu(A)$이다. $T$가 섞임이면 이 값은 $\mu(A)^2$으로 수렴해야 하지만, $0 < \mu(A) < 1$이므로 $\mu(A) \ne \mu(A)^2$이다.

(ii) $\beta = k\alpha - \lfloor k\alpha \rfloor$라 하자. [[measure-preserving-map-examples|보측변환의 예]]의 (1)의 (iii)과 (i)에 의해 $R_\alpha^k = R_{k\alpha} = R_\beta$이고, $R_\beta^{-1}(A)$는 두 집합 $[-\beta, \tfrac{1}{2} - \beta) \cap [0, 1)$과 $[1 - \beta, \tfrac{3}{2} - \beta) \cap [0, 1)$의 합집합이다.

- $\beta \le \tfrac{1}{2}$이면 $[0, \tfrac{1}{2})$에 드는 부분은 첫째 집합에서 $[0, \tfrac{1}{2} - \beta)$이고, $1 - \beta \ge \tfrac{1}{2}$이므로 둘째 집합에서는 없다. 길이는 $\tfrac{1}{2} - \beta$이다.
- $\beta > \tfrac{1}{2}$이면 첫째 집합은 공집합이다. $1 - \beta < \tfrac{1}{2}$이고 $\tfrac{3}{2} - \beta > \tfrac{1}{2}$이므로 둘째 집합에서 $[0, \tfrac{1}{2})$에 드는 부분은 $[1 - \beta, \tfrac{1}{2})$이다. 길이는 $\beta - \tfrac{1}{2}$이다.

어느 경우에나 $\bigl|\tfrac{1}{2} - \beta\bigr|$이다.

$R_\alpha$가 섞임이면 이 값은 $k$가 커질 때 $\lambda(A)^2 = \tfrac{1}{4}$로 수렴해야 한다. 그런데 $k\alpha - \lfloor k\alpha \rfloor < \tfrac{1}{8}$인 자연수 $k$가 무한히 많고, 그런 $k$에서 이 값은 $\tfrac{3}{8}$보다 크다. 실제로 $\alpha$가 무리수이면 [[dense-orbits-of-irrational-rotations|무리수 회전의 조밀한 궤도]]의 (3)을 수열 $(k\alpha)$와 $y = 0$, $\varepsilon = \tfrac{1}{8}$에 쓴 것이고, $\alpha = \tfrac{p}{q}$($p$는 정수, $q$는 자연수)이면 $q$의 배수인 모든 자연수 $k$에서 $k\alpha - \lfloor k\alpha \rfloor = 0$이다. 따라서 $R_\alpha$는 섞임이 아니다.

**(6)** $A, B \in \mathcal{A}$라 하자. $\mu(A) = 0$이거나 $\mu(B) = 0$이면 $\mu(T^{-k}(B)) = \mu(B)$이므로 모든 $k$에서 $\mu(A \cap T^{-k}(B)) = 0 = \mu(A)\,\mu(B)$이다. $\mu(A) = \mu(B) = 1$이면 $X - (A \cap T^{-k}(B))$는 확률이 $0$인 $X - A$와 $X - T^{-k}(B)$의 합집합이므로 $\mu(A \cap T^{-k}(B)) = 1 = \mu(A)\,\mu(B)$이다.
:::

## 예시와 반례

:::example[무리수 회전에서 오르내리는 상관]
$\alpha = \sqrt{2} - 1$이고 $A = [0, \tfrac{1}{2})$이라 합시다. [[sqrt2-is-irrational|2의 제곱근은 무리수]]이므로 $\alpha$도 무리수입니다. (5)의 (ii)의 식으로 $\lambda(A \cap R_\alpha^{-k}(A))$를 셈하면 $k = 0, 1, 2, 3, 4, 5$에서 차례로 약 $0.5$, $0.086$, $0.328$, $0.257$, $0.157$, $0.429$이고, $k = 12$에서는 약 $0.471$입니다. $12\alpha$가 정수 $5$에 가까워서 열두 번 돌리면 $A$가 거의 제자리로 오기 때문입니다.

이 수들은 $\tfrac{1}{4}$로 가지 않습니다. 그러나 [[ergodicity-of-circle-rotation|회전의 에르고딕성]]의 (3)에 의해 $R_\alpha$는 에르고딕이므로 평균은 $\tfrac{1}{4}$로 갑니다. 그러므로 (3)의 (i)의 역은 성립하지 않습니다.
:::

:::counterexample[한 쌍의 집합에서만 맞는 상관]
$X = \{0, 1, 2, 3\}$에 고른 확률 $P$를 주고([[set-algebra-probability-from-a-measure-space|집합대수 확률공간과 측도공간의 일치]]의 (6)) $T$가 $0$과 $1$을, $2$와 $3$을 맞바꾼다고 합시다. 전단사이므로 보측변환입니다([[measure-preserving-map-examples|보측변환의 예]]의 (3)의 (ii)). $A = \{0, 2\}$, $B = \{0, 1\}$이면 $T^{-1}(B) = B$이므로 모든 $k$에서 $P(A \cap T^{-k}(B)) = P(\{0\}) = \tfrac{1}{4} = P(A)\,P(B)$입니다.

그러나 $T^2 = i_X$이고 $P(A) = \tfrac{1}{2}$이므로 (5)의 (i)에 의해 $T$는 섞임이 아닙니다. $B$에 대하여 $T^{-1}(B) = B$이고 $P(B) = \tfrac{1}{2}$이므로 에르고딕도 아닙니다. 상관이 곱으로 가는 것을 몇 쌍에서 보았다고 해서 섞임이라고 할 수는 없고, (4)의 조건을 만족하는 집합족 전체에서 보아야 합니다.
:::

:::counterexample[에르고딕인 맞바꿈]
$X = \{0, 1\}$에 고른 확률 $P$를 주고 $T$가 두 점을 맞바꾼다고 합시다. $A = \{0\}$이면 $P(A \cap T^{-k}(A))$는 $k$가 짝수일 때 $\tfrac{1}{2}$, 홀수일 때 $0$이므로 수렴하지 않습니다. $T$는 에르고딕입니다. $A$나 $B$가 $\emptyset$ 또는 $X$이면 모든 상관이 곱과 같고, 둘 다 한 점이면 상관이 $\tfrac{1}{2}$과 $0$을 번갈아 평균이 $\tfrac{1}{4}$로 가기 때문입니다. 섞임은 (3)의 (ii)에 의해 모든 $T^m$으로 이어지지만, 여기서 $T^2 = i_X$는 에르고딕도 아닙니다.
:::

## 확인 질문

:::check[$T$가 보측변환이고 $T^2$이 섞임이면 $T$도 섞임인가?]
그렇습니다. $A, B \in \mathcal{A}$라 합시다. 짝수 $k = 2j$에서는 $\mu(A \cap T^{-2j}(B))$가 $T^2$의 $j$걸음 뒤의 상관이므로 $\mu(A)\,\mu(B)$로 갑니다. 홀수 $k = 2j + 1$에서는 $T^{-(2j+1)}(B) = T^{-2j}(T^{-1}(B))$이므로 $A$와 $T^{-1}(B)$의 상관이고, $\mu(A)\,\mu(T^{-1}(B)) = \mu(A)\,\mu(B)$로 갑니다. 두 경우의 극한이 같으므로 전체가 수렴합니다. (3)의 (ii)와 합치면 $T$가 섞임인 것과 $T^2$이 섞임인 것은 같은 말입니다.
:::

:::check[섞임인 $T$에 대하여 $T^{-1}(A) = A$인 $A \in \mathcal{A}$의 확률은 무엇인가?]
$0$이거나 $1$입니다. 모든 $k$에서 $T^{-k}(A) = A$이므로 $\mu(A \cap T^{-k}(A)) = \mu(A)$이고, 극한은 $\mu(A)^2$이어야 합니다. $\mu(A) = \mu(A)^2$인 실수는 $0$과 $1$뿐입니다. 한 번이 아니라 $m$번 만에 $T^{-m}(A) = A$가 되는 $A$에서도 $m$의 배수인 $k$만 보면 같은 결론이 나옵니다. 에르고딕이기만 한 변환에서는 뒤의 결론이 성립하지 않을 수 있습니다. 두 점을 맞바꾸는 변환에서 $m = 2$, $A = \{0\}$이 그런 경우입니다.
:::
