---
title: 축소사상계와 허친슨 연산자
title_en: Iterated Function Systems and the Hutchinson Operator
aliases: [축소사상계, 반복함수계, 허친슨 연산자, 낱말의 합성, iterated function system, IFS, Hutchinson operator]
kind: definition
field: dynamical-systems
msc: ["28A80", "37B10"]
level: undergrad
summary: 완비 거리공간의 축소 사상 유한 개를 축소사상계라 하고, 집합을 그 사상들의 상의 합집합으로 보내는 허친슨 연산자와 낱말마다의 합성을 정의한다. 허친슨 연산자가 하우스도르프 거리를 줄인다는 것과, 모든 사상이 자신 안으로 보내는 닫힌 공을 구한다.
requires: [contraction-mapping, complete-metric-space, hausdorff-distance, probability-on-infinite-sequences, iterates-of-a-map, open-ball, finite-product-of-reals, lipschitz-map]
sources:
  - ref: lesniak-snigireva-strobin-ifs-manual
    loc: "Definition 1.3 (p.3), Definition 2.2 (iii)와 그 아래의 예 (p.4), Definition 2.12 (p.6), Lemma 2.17 (p.7)"
    checked: original
    note: "Definition 1.3 은 위상공간이나 거리공간의 사상 유한 개를 모두 축소사상계(iterated function system)라 하고 축소 사상이라는 조건을 두지 않는다. 이 항목은 완비 거리공간의 축소 사상만 다루고 축소 상수를 함께 정해 둔다. 허친슨 연산자의 정의는 같다. 축소 사상만으로 된 계를 Definition 2.12 는 Banach contractive 라 부른다. p.4 는 서로 다른 두 점의 거리를 줄이지만 고정점이 없는 사상으로 [0, ∞) 의 x + e^{−x} 를 들고, 반례 '거리를 줄이지만 축소 상수가 없는 사상'은 같은 현상을 다른 식으로 보인다. Lemma 2.17 은 립시츠 상수를 곱하는 것보다 넓은 방식으로 거리를 줄이는 사상에서 (1)과 같은 결론을 보인다. (1)은 그 특별한 경우이고 증명의 방법도 같다."
  - ref: barnsley-vince-chaos-game
    loc: "Definition 1 (p.3), Theorem 1 (iii) (p.5), F^k 의 정의 (p.6)"
    checked: original
    note: "Definition 1 은 완비 거리공간과 그 위의 연속 사상 유한 개를 묶은 것으로 정의하고, 축소 사상이라는 조건을 두지 않는다. Theorem 1 (iii)은 사상이 모두 축소 사상이면 허친슨 연산자가 하우스도르프 거리로 축소 사상이라는 것이고, 증명은 다른 문헌에 맡긴다. 연산자를 k 번 되풀이한 것이 길이 k 인 낱말의 합성의 상들의 합집합이라는 (2)의 식을 p.6 에 적는다."
  - ref: michelucci-hausdorff-examples
    loc: "Definition 3.1 (p.8–9), Definition 3.3 (p.11)"
    checked: original
    note: "Definition 3.3 은 완비 거리공간의 축소 사상 유한 개를 축소사상계라 하고 축소비를 0 이상 1 미만으로 둔다. 이 항목의 정의와 같다. 예시 '구간을 둘로 줄이는 두 사상'에서 [0, 1] 에 연산자를 되풀이한 집합은 Definition 3.1 이 칸토어 집합을 만드는 단계의 집합과 같다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
축소 사상과 축소 상수는 [[contraction-mapping|축소 사상과 고정점]], 완비 거리공간은 [[complete-metric-space]], $\mathscr{K}(X)$와 $\operatorname{hdist}$는 [[hausdorff-distance|하우스도르프 거리]]의 것이다. $N$은 자연수이고, 글자 $1, \dots, N$의 낱말과 $S = \{1, \dots, N\}$일 때의 $S^n$, 두 낱말을 이은 $uv$는 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 것이다. $(X, d)$는 공집합이 아닌 완비 거리공간이다.

**축소사상계.** $X$에서 $X$로의 사상 $f_1, \dots, f_N$과 실수 $c_1, \dots, c_N$이 있어 모든 $i$에서 $0 \le c_i < 1$이고 $f_i$가 축소 상수 $c_i$의 축소 사상이라 하자. 이때 $\mathbf{f} = (f_1, \dots, f_N)$을 $c_1, \dots, c_N$과 함께 $X$ 위의 **축소사상계**(iterated function system)라 하고
$$
c = \max\{c_1, \dots, c_N\}
$$
으로 쓴다. $0 \le c < 1$이다.

**허친슨 연산자.** $A \subseteq X$에 대하여
$$
\operatorname{Hut}_{\mathbf{f}}(A) = f_1(A) \cup \dots \cup f_N(A)
$$
로 정하고, $\operatorname{Hut}_{\mathbf{f}}$를 $\mathbf{f}$의 **허친슨 연산자**(Hutchinson operator)라 한다. 그 $n$번 [[iterates-of-a-map|반복]]을 $\operatorname{Hut}_{\mathbf{f}}^n$으로 쓴다.

**낱말의 합성.** $0$ 이상인 정수 $n$과 낱말 $u = u_1 \cdots u_n \in S^n$에 대하여
$$
\begin{aligned}
f_u &= f_{u_1} \circ f_{u_2} \circ \dots \circ f_{u_n}, \\
c_u &= c_{u_1} c_{u_2} \cdots c_{u_n}
\end{aligned}
$$
으로 정한다. $u$가 빈 낱말이면 $f_u$는 $X$의 항등사상이고 $c_u = 1$이다. $f_u$는 마지막 글자의 사상을 먼저, 첫 글자의 사상을 맨 나중에 적용한다.

다음이 성립한다. 아래에서 $u$, $v$는 낱말이다.

1. (콤팩트 집합 위에서 축소) $A \in \mathscr{K}(X)$이면 $\operatorname{Hut}_{\mathbf{f}}(A) \in \mathscr{K}(X)$이다. $A, B \in \mathscr{K}(X)$이면
   $$
   \begin{aligned}
   &\operatorname{hdist}\bigl(\operatorname{Hut}_{\mathbf{f}}(A), \operatorname{Hut}_{\mathbf{f}}(B)\bigr) \\
   &\quad \le c \operatorname{hdist}(A, B)
   \end{aligned}
   $$
   이다.
2. (낱말과 반복) $f_{uv} = f_u \circ f_v$이고 $c_{uv} = c_u c_v$이다. $f_u$는 $c_u$-립시츠이고, $u$의 길이가 $n$이면 $c_u \le c^n$이다. $A \subseteq X$이고 $n$이 $0$ 이상인 정수이면
   $$
   \operatorname{Hut}_{\mathbf{f}}^n(A) = \bigcup_{u \in S^n} f_u(A)
   $$
   이다.
3. (자신 안으로 들어가는 닫힌 공) $a \in X$이고 $D = \max_{1 \le i \le N} d(a, f_i(a))$라 하자. $r > 0$이고 $r \ge \dfrac{D}{1 - c}$이면 모든 $i$에서 $f_i(C(a, r)) \subseteq C(a, r)$이다. 여기서 $C(a, r)$는 [[open-ball|닫힌 공]]이다. 또 모든 낱말 $u$에서 $d(a, f_u(a)) \le \dfrac{D}{1 - c}$이다.
:::

:::english
Contractions and contraction constants, complete metric spaces, and $\mathscr{K}(X)$ and $\operatorname{hdist}$ are as in the entries on contraction mappings, complete metric spaces and the Hausdorff distance. $N$ is a natural number; words in the letters $1, \dots, N$, the set $S^n$ for $S = \{1, \dots, N\}$, and the concatenation $uv$ of two words are as in the entry on probability on the space of infinite sequences. $(X, d)$ is a nonempty complete metric space.

**Iterated function systems.** Let $f_1, \dots, f_N$ be maps from $X$ to $X$ and $c_1, \dots, c_N$ real numbers such that for every $i$, $0 \le c_i < 1$ and $f_i$ is a contraction with contraction constant $c_i$. Then $\mathbf{f} = (f_1, \dots, f_N)$, together with $c_1, \dots, c_N$, is called an **iterated function system** on $X$, and we write
$$
c = \max\{c_1, \dots, c_N\}.
$$
We have $0 \le c < 1$.

**The Hutchinson operator.** For $A \subseteq X$ put
$$
\operatorname{Hut}_{\mathbf{f}}(A) = f_1(A) \cup \dots \cup f_N(A),
$$
and call $\operatorname{Hut}_{\mathbf{f}}$ the **Hutchinson operator** of $\mathbf{f}$. Its $n$th iterate is written $\operatorname{Hut}_{\mathbf{f}}^n$.

**Compositions along words.** For an integer $n \ge 0$ and a word $u = u_1 \cdots u_n \in S^n$ put
$$
\begin{aligned}
f_u &= f_{u_1} \circ f_{u_2} \circ \dots \circ f_{u_n}, \\
c_u &= c_{u_1} c_{u_2} \cdots c_{u_n}
\end{aligned}
$$
If $u$ is the empty word, $f_u$ is the identity map of $X$ and $c_u = 1$. The map $f_u$ applies the map of the last letter first and the map of the first letter last.

The following hold. Below, $u$ and $v$ are words.

1. (Contraction on compact sets) If $A \in \mathscr{K}(X)$, then $\operatorname{Hut}_{\mathbf{f}}(A) \in \mathscr{K}(X)$. If $A, B \in \mathscr{K}(X)$, then
   $$
   \begin{aligned}
   &\operatorname{hdist}\bigl(\operatorname{Hut}_{\mathbf{f}}(A), \operatorname{Hut}_{\mathbf{f}}(B)\bigr) \\
   &\quad \le c \operatorname{hdist}(A, B).
   \end{aligned}
   $$
2. (Words and iterates) $f_{uv} = f_u \circ f_v$ and $c_{uv} = c_u c_v$. The map $f_u$ is $c_u$-Lipschitz, and $c_u \le c^n$ if $u$ has length $n$. If $A \subseteq X$ and $n \ge 0$ is an integer, then
   $$
   \operatorname{Hut}_{\mathbf{f}}^n(A) = \bigcup_{u \in S^n} f_u(A).
   $$
3. (A closed ball mapped into itself) Let $a \in X$ and $D = \max_{1 \le i \le N} d(a, f_i(a))$. If $r > 0$ and $r \ge \dfrac{D}{1 - c}$, then $f_i(C(a, r)) \subseteq C(a, r)$ for every $i$. Here $C(a, r)$ is the closed ball. Moreover $d(a, f_u(a)) \le \dfrac{D}{1 - c}$ for every word $u$.
:::

## 직관

축소 복사기가 $N$대 있다고 합시다. 그림 한 장을 넣으면 복사기마다 제 비율로 줄여 정해진 자리에 놓고, 그것들을 한 장에 겹쳐 내보냅니다. 이 한 번의 작업이 허친슨 연산자입니다. 나온 그림을 다시 넣는 일을 되풀이하면, $n$번째에는 처음 그림을 $n$번씩 줄인 조각이 $N^n$개 놓입니다. 조각마다 어느 복사기를 어떤 차례로 거쳤는지가 길이 $n$인 낱말입니다((2)).

낱말을 읽는 차례에 주의해야 합니다. $f_{12} = f_1 \circ f_2$이므로 먼저 적용하는 것은 $f_2$입니다. 그래서 첫 글자가 조각의 큰 위치를 정하고, 뒤의 글자로 갈수록 그 안에서의 세밀한 위치를 정합니다. 주소를 큰 단위부터 적는 것과 같습니다.

한 사상이 거리를 $c_i$배 이하로 줄이면 집합 사이의 하우스도르프 거리도 그만큼 줄고, 합집합은 가장 덜 줄어든 것만큼은 줄어듭니다. 그래서 허친슨 연산자의 축소 상수로 가장 큰 $c$를 쓸 수 있습니다((1)). (3)은 되풀이하는 동안 그림이 멀리 달아나지 않는다는 것입니다. 한 번에 중심이 옮겨 가는 거리 $D$와 줄어드는 비율 $c$를 견주면, 충분히 큰 공은 자신 안으로 들어갑니다.

## 성질의 증명

:::proof
**1의 증명.** 각 $f_i$는 립시츠 사상이므로 [[hausdorff-distance]]의 (4)에 의해 $f_i(A) \in \mathscr{K}(X)$이고 $\operatorname{hdist}(f_i(A), f_i(B)) \le c_i \operatorname{hdist}(A, B) \le c \operatorname{hdist}(A, B)$이다. 같은 항목의 (3)에 의해 $\operatorname{Hut}_{\mathbf{f}}(A) \in \mathscr{K}(X)$이고, $\operatorname{hdist}(\operatorname{Hut}_{\mathbf{f}}(A), \operatorname{Hut}_{\mathbf{f}}(B))$는 $\operatorname{hdist}(f_i(A), f_i(B))$들의 최댓값 이하이므로 $c \operatorname{hdist}(A, B)$ 이하이다.

**2의 증명.** $f_{uv}$는 $u$의 글자의 사상들과 $v$의 글자의 사상들을 차례로 합성한 것이고 합성은 결합법칙을 만족하므로 $f_{uv} = f_u \circ f_v$이다. $c_{uv} = c_u c_v$는 [[finite-product-of-reals]]의 (2)이다. 빈 낱말에서 항등사상은 $1$-립시츠이다. $f_u$가 $c_u$-립시츠이고 $i$가 글자이면 $f_{ui} = f_u \circ f_i$는 [[lipschitz-map]]의 (4)에 의해 $c_u c_i$-립시츠이고 $c_{ui} = c_u c_i$이므로, 낱말의 길이에 대한 귀납법으로 모든 $f_u$는 $c_u$-립시츠이다. 또 $0 \le c_u \le c^n$이면 $0 \le c_{ui} \le c^n \cdot c = c^{n+1}$이므로 $c_u \le c^n$도 귀납법으로 얻는다.

마지막 식도 $n$에 대한 귀납법으로 보인다. $n = 0$이면 양쪽이 $A$이다. $n$에서 성립하면
$$
\begin{aligned}
\operatorname{Hut}_{\mathbf{f}}^{n+1}(A) &= \bigcup_{i \in S} f_i\Bigl(\bigcup_{u \in S^n} f_u(A)\Bigr) \\
&= \bigcup_{i \in S} \bigcup_{u \in S^n} f_{iu}(A)
\end{aligned}
$$
이다. 길이 $n + 1$인 낱말은 글자 $i$와 $u \in S^n$에 대하여 $iu$로 정확히 한 가지로 쓰이므로 오른쪽은 $v \in S^{n+1}$에 걸친 $f_v(A)$의 합집합이다.

**3의 증명.** $x \in C(a, r)$이면 $D \le (1 - c) r$이므로
$$
\begin{aligned}
&d(a, f_i(x)) \\
&\quad \le d(a, f_i(a)) + d(f_i(a), f_i(x)) \\
&\quad \le D + c r \le r
\end{aligned}
$$
이다. 둘째 주장은 길이에 대한 귀납법으로 보인다. $M = \dfrac{D}{1 - c}$라 하면 $D + cM = M$이다. 빈 낱말에서는 $d(a, a) = 0 \le M$이다. $d(a, f_u(a)) \le M$이고 $i$가 글자이면
$$
\begin{aligned}
&d(a, f_{iu}(a)) \\
&\quad \le d(a, f_i(a)) \\
&\qquad + d(f_i(a), f_i(f_u(a))) \\
&\quad \le D + cM = M
\end{aligned}
$$
이다. 길이가 $1$ 이상인 낱말은 모두 $iu$의 꼴이므로 증명이 끝난다.
:::

## 예시와 반례

:::example[구간을 둘로 줄이는 두 사상]
$X = \mathbb{R}$에서 $f_1(x) = \frac{x}{3}$, $f_2(x) = \frac{x + 2}{3}$이라 하면 $c_1 = c_2 = \frac13$입니다. $[0, 1]$에 허친슨 연산자를 적용하면 $\left[0, \frac13\right] \cup \left[\frac23, 1\right]$이고, 한 번 더 적용하면 길이 $\frac19$인 구간 네 개가 됩니다. 그 네 구간은 낱말 $11$, $12$, $21$, $22$의 상이고, 예를 들어 $f_{12}([0, 1]) = f_1\left(\left[\frac23, 1\right]\right) = \left[\frac29, \frac13\right]$입니다.

$a = 0$이면 $D = \frac23$이고 $\frac{D}{1 - c} = 1$입니다. 닫힌 공 $C(0, 1) = [-1, 1]$은 $f_1$에 의해 $\left[-\frac13, \frac13\right]$로, $f_2$에 의해 $\left[\frac13, 1\right]$로 가므로 정말로 자신 안으로 들어갑니다. 둘째 구간의 오른쪽 끝이 $1$이므로 중심이 $0$인 공은 이보다 작게 잡을 수 없습니다.
:::

:::example[합성의 차례가 다른 두 낱말]
$X = \mathbb{R}$에서 $f_1(x) = \frac{x}{2}$, $f_2(x) = \frac{x + 1}{2}$이라 하면
$$
f_{12}(x) = \frac{x + 1}{4}, \qquad f_{21}(x) = \frac{x + 2}{4}
$$
입니다. $[0, 1]$의 상은 각각 $\left[\frac14, \frac12\right]$과 $\left[\frac12, \frac34\right]$입니다. 앞의 것은 $f_1$의 상 안에, 뒤의 것은 $f_2$의 상 안에 있습니다. 첫 글자가 큰 위치를 정합니다.
:::

:::counterexample[거리를 줄이지만 축소 상수가 없는 사상]
$X = \mathbb{R}$에서 $f(x) = \sqrt{x^2 + 1}$이라 합시다. 서로 다른 두 실수 $x$, $y$에서
$$
\begin{aligned}
&\lvert f(x) - f(y) \rvert \\
&\quad = \frac{\lvert x - y \rvert \, \lvert x + y \rvert}{\sqrt{x^2 + 1} + \sqrt{y^2 + 1}} \\
&\quad < \lvert x - y \rvert
\end{aligned}
$$
이지만, $x = t + 1$, $y = t$에서 $t$를 키우면 두 거리의 비가 $1$로 다가가므로 $1$보다 작은 축소 상수가 없습니다. 이 사상 하나로는 축소사상계가 되지 않습니다. $f(A) = A$인 공집합이 아닌 콤팩트 집합 $A$도 없습니다. $A$의 가장 큰 원소를 $m$이라 하면 $f(m) > m$이기 때문입니다.
:::

## 확인 질문

:::check[한 점으로 보내는 두 사상]
$f_1$이 모든 점을 $p$로, $f_2$가 모든 점을 $q$로 보내면 $\operatorname{Hut}_{\mathbf{f}}(A)$는 무엇일까요? 축소 상수로 무엇을 쓸 수 있을까요?

---

$A$가 공집합이 아니면 $\{p, q\}$이고, $A = \emptyset$이면 $\emptyset$입니다. 두 점의 상 사이의 거리가 늘 $0$이므로 $c_1 = c_2 = 0$을 쓸 수 있습니다. 이때 (1)은 공집합이 아닌 두 콤팩트 집합의 상이 같다는 말이 됩니다.
:::

:::check[글자가 셋일 때의 조각의 개수]
$N = 3$이고 $c_1 = \frac12$, $c_2 = c_3 = \frac14$입니다. $\operatorname{Hut}_{\mathbf{f}}^2(A)$는 몇 개의 $f_u(A)$의 합집합이고, 가장 큰 $c_u$는 얼마일까요?

---

길이 $2$인 낱말은 $9$개이므로 $9$개의 합집합입니다. 다만 서로 다른 낱말의 상이 겹치거나 같을 수는 있습니다. $c_u$가 가장 큰 것은 $u = 11$일 때이고 그 값은 $\frac14 = c^2$입니다.
:::
