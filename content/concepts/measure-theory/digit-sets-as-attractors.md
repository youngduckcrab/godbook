---
title: 자릿수로 정한 집합
title_en: Sets Defined by Digits
aliases: [자릿수 집합, 격자 집합, 시에르핀스키 양탄자, digit set, Sierpinski carpet, grid-like self-similar set]
kind: proposition
field: measure-theory
msc: ["28A80", "11A63"]
level: undergrad
summary: b진법으로 쓸 때 정해 둔 숫자만 쓰는 수 전체의 집합은 간단한 축소사상계의 끌개이다. 모든 숫자를 허용하면 닫힌구간이 되고, 3진법에서 0과 2만 허용하면 칸토어의 삼분 집합이 된다. 평면에서 같은 일을 하면 시에르핀스키 양탄자 같은 격자 집합이 나오고, 격자 칸을 하나라도 빼면 그 부피는 0이다.
requires: [iterated-function-system, attractor-of-an-iterated-function-system, address-map, sum-of-a-series, cantor-set-is-null, closed-box-in-rn, set-of-content-zero, expanding-tent-and-cantor-set, convergence-and-completeness-of-rn, jordan-measurable-set-operations, geometric-sequence-limit]
proof: full
sources:
  - ref: nechba-hausdorff-measure-introduction
    loc: "4절 (p.24–25)"
    checked: original
    note: "4절은 칸토어의 삼분 집합을 구간의 가운데 삼분의 일을 되풀이해 빼는 방법으로 만든다. 이 항목의 (4)는 그 집합을 3진법의 숫자로 나타낸다. 증명은 이 사이트의 도구로 썼다."
  - ref: shmerkin-projections-of-fractals
    loc: "2절 (p.2), 7.3절 첫 문단 (p.17)"
    checked: original
    note: "2절의 축소사상계의 끌개에 관한 일반적인 설명을 이 항목의 사상들에 쓴다. 7.3절은 단위 정사각형을 서로 겹치지 않는 직사각형들로 보내는 아핀 사상들의 끌개를 자기아핀 양탄자라 부르고, 대체로 그 직사각형들을 두 좌표축에 사영한 것이 겹치지 않거나 꼭 겹치기를 요구한다. (6)의 격자 집합은 그 직사각형이 모두 한 변이 1/b 인 격자의 칸인 경우이다. 증명은 이 사이트의 도구로 썼다."
  - ref: michelucci-hausdorff-examples
    loc: "3.3절 Definition 3.1 (p.8–9)"
    checked: original
    note: "칸토어의 삼분 집합을, 남은 구간마다 가운데 삼분의 일을 빼는 단계의 집합들의 교집합으로 정한다. (4)는 이 집합을 숫자 0 과 2 로 나타낸 것이다."
  - ref: semmes-hausdorff-measure
    loc: "43절의 마지막 문단 (p.39)"
    checked: original
    note: "시에르핀스키 양탄자를, 길이가 유한하고 상수가 아닌 연속 경로를 많이 가진 프랙털 집합의 예로 이름만 든다. 예시 '시에르핀스키 양탄자'에서 집합에 포함됨을 보인 네 변이 그런 경로이다."
  - ref: allaart-kawamura-takagi
    loc: "3절 Theorem 3.1 과 그 증명 (p.13)"
    checked: original
    note: "타카기 함수가 최댓값을 갖는 점 전체의 집합이 4진법으로 숫자 1 과 2 만 써서 나타낼 수 있는 수 전체라고 적는다. b = 4 이고 D = {1, 2} 인 K_D 이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$b$는 $2$ 이상인 정수이다. 축소사상계와 낱말의 합성 $f_u$, $\operatorname{Hut}_{\mathbf{f}}$는 [[iterated-function-system|축소사상계와 허친슨 연산자]], 끌개는 [[attractor-of-an-iterated-function-system|끌개의 존재와 유일성]], $\operatorname{adr}$는 [[address-map|주소 사상]]의 것이다. 무한급수의 합 $\sum_{k=1}^{\infty}$는 [[sum-of-a-series|급수의 합의 기호]]의 것이다.

**수직선의 경우.** $D$가 $\{0, 1, \dots, b - 1\}$의 공집합이 아닌 부분집합이고 원소가 $N$개라 하자. 그 원소를 $\delta_1, \dots, \delta_N$으로 번호 붙이고
$$
f_i(t) = \frac{t + \delta_i}{b} \quad (1 \le i \le N)
$$
로 정한 축소사상계의 끌개를 $K_D$로 쓴다. 축소 상수는 모두 $1/b$이다. 번호를 바꾸어도 허친슨 연산자가 같으므로 $K_D$는 $D$만으로 정해진다.

1. (자릿수로 쓴 끌개) $x \in \{1, \dots, N\}^{\mathbb{N}}$이면 $\operatorname{adr}(x) = \sum_{k=1}^{\infty} \delta_{x_k} b^{-k}$이다. 따라서
   $$
   \begin{aligned}
   K_D = \Bigl\{\sum_{k=1}^{\infty} d_k b^{-k} : {}&\text{모든 } k \text{에서} \\
   &d_k \in D\Bigr\}
   \end{aligned}
   $$
   이고 $K_D \subseteq [0, 1]$이다.
2. (모든 숫자) $D = \{0, 1, \dots, b - 1\}$이면 $K_D = [0, 1]$이다. 곧 $[0, 1]$의 모든 수는 $d_k \in \{0, \dots, b - 1\}$인 $\sum_{k=1}^{\infty} d_k b^{-k}$의 꼴이다.
3. (숫자 하나) $D = \{\delta\}$이면 $K_D = \left\{\dfrac{\delta}{b - 1}\right\}$이다.
4. (칸토어의 삼분 집합) $b = 3$이고 $D = \{0, 2\}$이면 $K_D$는 [[cantor-set-is-null|칸토어의 삼분 집합]]이다.
5. (두 가지로 쓰이는 수) $(d_k)$와 $(d'_k)$가 항이 $\{0, \dots, b - 1\}$의 원소인 서로 다른 수열이고, 처음으로 다른 자리 $m$에서 $d_m < d'_m$이라 하자. 그러면
   $$
   \sum_{k=1}^{\infty} d_k b^{-k} \le \sum_{k=1}^{\infty} d'_k b^{-k}
   $$
   이다. 등호가 성립하는 것은 정확히 $d'_m = d_m + 1$이고, $k > m$인 모든 $k$에서 $d_k = b - 1$이고 $d'_k = 0$일 때이다.

**평면의 경우.** $D$가 $\{0, \dots, b - 1\} \times \{0, \dots, b - 1\}$의 공집합이 아닌 부분집합이고 원소가 $N$개라 하자. 그 원소를 $\delta_1, \dots, \delta_N$으로 번호 붙여 $\mathbb{R}^2$의 점으로 보고, $y \in \mathbb{R}^2$에 대하여 $f_i(y) = \frac1b(y + \delta_i)$로 정한 축소사상계의 끌개를 $D$가 정하는 **격자 집합**(grid set)이라 하고 역시 $K_D$로 쓴다. $b = 3$이고 $D$가 $(1, 1)$을 뺀 여덟 개의 순서쌍 전체일 때의 $K_D$를 **시에르핀스키 양탄자**(Sierpiński carpet)라 한다. $Q$는 $(0, 0)$과 $(1, 1)$이 정하는 [[closed-box-in-rn|닫힌 상자]]이고, 부피가 $0$인 집합은 [[set-of-content-zero]]의 것이다.

6. (두 자릿수) $K_D$는 모든 $k$에서 $(p_k, q_k) \in D$인 두 수열 $(p_k)$, $(q_k)$에 대한 점
   $$
   \Bigl(\sum_{k=1}^{\infty} p_k b^{-k},\ \sum_{k=1}^{\infty} q_k b^{-k}\Bigr)
   $$
   전체의 집합이고 $K_D \subseteq Q$이다. 특히 $D = A \times B$이면 $K_D$는 $s \in K_A$, $t \in K_B$인 점 $(s, t)$ 전체의 집합이다.
7. (단계와 부피) $n$이 $0$ 이상인 정수이면 $\operatorname{Hut}_{\mathbf{f}}^n(Q)$는 변의 길이가 $b^{-n}$인 닫힌 상자 $N^n$개의 합집합이고, 그 가운데 어느 둘의 교집합도 부피가 $0$이며,
   $$
   \begin{gathered}
   K_D \subseteq \operatorname{Hut}_{\mathbf{f}}^n(Q), \\
   \operatorname{vol}\bigl(\operatorname{Hut}_{\mathbf{f}}^n(Q)\bigr) = \left(\frac{N}{b^2}\right)^n
   \end{gathered}
   $$
   이다. $N < b^2$이면 $K_D$는 부피가 $0$이고, $N = b^2$이면 $K_D = Q$이다.
:::

:::english
$b$ is an integer with $b \ge 2$. Iterated function systems, the compositions $f_u$ along words and $\operatorname{Hut}_{\mathbf{f}}$, the attractor, and the address map $\operatorname{adr}$ are as in the entries on them. The sum $\sum_{k=1}^{\infty}$ is the sum of an infinite series.

**On the line.** Let $D$ be a nonempty subset of $\{0, 1, \dots, b - 1\}$ with $N$ elements. Number its elements $\delta_1, \dots, \delta_N$ and write $K_D$ for the attractor of the iterated function system
$$
f_i(t) = \frac{t + \delta_i}{b} \quad (1 \le i \le N).
$$
All contraction constants are $1/b$. Renumbering does not change the Hutchinson operator, so $K_D$ depends only on $D$.

1. (The attractor in digits) If $x \in \{1, \dots, N\}^{\mathbb{N}}$, then $\operatorname{adr}(x) = \sum_{k=1}^{\infty} \delta_{x_k} b^{-k}$. Hence
   $$
   \begin{aligned}
   K_D = \Bigl\{\sum_{k=1}^{\infty} d_k b^{-k} : {}&d_k \in D \\
   &\text{for all } k\Bigr\}
   \end{aligned}
   $$
   and $K_D \subseteq [0, 1]$.
2. (All digits) If $D = \{0, 1, \dots, b - 1\}$, then $K_D = [0, 1]$. That is, every number in $[0, 1]$ has the form $\sum_{k=1}^{\infty} d_k b^{-k}$ with $d_k \in \{0, \dots, b - 1\}$.
3. (One digit) If $D = \{\delta\}$, then $K_D = \left\{\dfrac{\delta}{b - 1}\right\}$.
4. (Cantor ternary set) If $b = 3$ and $D = \{0, 2\}$, then $K_D$ is the Cantor ternary set.
5. (Numbers written in two ways) Let $(d_k)$ and $(d'_k)$ be distinct sequences with terms in $\{0, \dots, b - 1\}$, and suppose that $d_m < d'_m$ at the first place $m$ where they differ. Then
   $$
   \sum_{k=1}^{\infty} d_k b^{-k} \le \sum_{k=1}^{\infty} d'_k b^{-k}.
   $$
   Equality holds if and only if $d'_m = d_m + 1$ and, for every $k > m$, $d_k = b - 1$ and $d'_k = 0$.

**In the plane.** Let $D$ be a nonempty subset of $\{0, \dots, b - 1\} \times \{0, \dots, b - 1\}$ with $N$ elements. Number its elements $\delta_1, \dots, \delta_N$, regard them as points of $\mathbb{R}^2$, and let $f_i(y) = \frac1b(y + \delta_i)$ for $y \in \mathbb{R}^2$. The attractor of this iterated function system is called the **grid set** determined by $D$ and is again written $K_D$. For $b = 3$ and $D$ consisting of the eight pairs other than $(1, 1)$, $K_D$ is called the **Sierpiński carpet**. $Q$ is the closed box determined by $(0, 0)$ and $(1, 1)$, and sets of content zero are as in the entry on them.

6. (Pairs of digits) $K_D$ is the set of all points
   $$
   \Bigl(\sum_{k=1}^{\infty} p_k b^{-k},\ \sum_{k=1}^{\infty} q_k b^{-k}\Bigr)
   $$
   for pairs of sequences $(p_k)$, $(q_k)$ with $(p_k, q_k) \in D$ for all $k$, and $K_D \subseteq Q$. In particular, if $D = A \times B$ then $K_D$ is the set of all points $(s, t)$ with $s \in K_A$ and $t \in K_B$.
7. (Stages and volume) For every integer $n \ge 0$, $\operatorname{Hut}_{\mathbf{f}}^n(Q)$ is the union of $N^n$ closed boxes with sides of length $b^{-n}$, any two of which meet in a set of content zero, and
   $$
   \begin{gathered}
   K_D \subseteq \operatorname{Hut}_{\mathbf{f}}^n(Q), \\
   \operatorname{vol}\bigl(\operatorname{Hut}_{\mathbf{f}}^n(Q)\bigr) = \left(\frac{N}{b^2}\right)^n.
   \end{gathered}
   $$
   If $N < b^2$ then $K_D$ has content zero, and if $N = b^2$ then $K_D = Q$.
:::

## 직관

수 $t$를 $b$로 나누면 소수점 아래의 숫자들이 오른쪽으로 한 칸씩 밀립니다. 거기에 $\delta/b$를 더하면 비어 있는 첫 자리에 숫자 $\delta$가 들어갑니다. 그래서 $f_i$는 "숫자 열의 맨 앞에 $\delta_i$를 끼워 넣는" 사상입니다. 주소 사상에서 글자를 앞에 붙이는 일이 여기서는 숫자를 앞에 붙이는 일입니다.

허용한 숫자만으로 쓰는 수 전체의 집합에 허용한 숫자 하나를 앞에 끼워 넣어도 역시 그런 수입니다. 거꾸로 그런 수에서 첫 숫자를 떼어 내면 다시 그런 수가 남습니다. 끌개의 조건이 바로 이것입니다.

평면에서는 가로와 세로의 숫자를 한꺼번에 정합니다. 정사각형을 $b \times b$개의 칸으로 나누고 허용한 칸만 남긴 다음, 남은 칸마다 같은 일을 되풀이하면 $K_D$가 됩니다. 칸을 하나라도 버리면 넓이가 단계마다 $1$보다 작은 같은 비율로 줄어들어 $0$으로 갑니다.

## 증명

:::idea
원점에서 출발한 $f_u(0)$은 숫자를 유한 개만 쓴 합이다. 주소 사상의 정의에 따라 극한을 취하면 무한급수가 된다. 닫힌구간이나 칸토어의 삼분 집합과 같다는 것은 끌개의 유일성과, 감소열의 교집합으로 끌개를 얻는 방법에서 나온다.
:::

:::hint
$f_{ij}(0) = f_i(f_j(0))$을 계산해 보라. $\delta_i$와 $\delta_j$는 각각 $b$의 몇 제곱으로 나뉘는가?
:::

:::hint
(5)에서는 두 급수의 차를 쓰고, $m$번째 자리 뒤의 숫자들이 만들 수 있는 가장 큰 차이를 구한다.
:::

:::proof
**유한 단계의 식.** 수직선의 경우와 평면의 경우 모두, 길이 $n$인 낱말 $u$에 대하여
$$
\begin{aligned}
f_u(y) = b^{-n} y &+ b^{-1}\delta_{u_1} + b^{-2}\delta_{u_2} \\
&+ \dots + b^{-n}\delta_{u_n}
\end{aligned}
$$
이다. $n = 0$이면 $f_u$는 항등사상이다. 길이 $n$에서 성립하면 $f_{iu}(y) = \frac1b (f_u(y) + \delta_i)$이므로 길이 $n + 1$에서도 성립한다.

**1의 증명.** 위의 식에서 $y = 0$으로 두면 $f_{x_1 \cdots x_n}(0) = \sum_{k=1}^{n} \delta_{x_k} b^{-k}$이다. [[address-map]]의 (1)에 의해 이 수열은 $\operatorname{adr}(x)$로 수렴하고, 이것은 급수의 부분합의 수열이므로 첫째 식을 얻는다. [[attractor-of-an-iterated-function-system]]의 (1)에 의해 $K_D$는 $\operatorname{adr}$의 상이고, 항이 $D$의 원소인 수열은 모두 $(\delta_{x_k})$의 꼴이므로 둘째 식을 얻는다. $0 \le t \le 1$이고 $0 \le \delta_i \le b - 1$이면 $0 \le f_i(t) \le 1$이므로 $\operatorname{Hut}_{\mathbf{f}}([0, 1]) \subseteq [0, 1]$이고, [[attractor-of-an-iterated-function-system]]의 (4)에 의해 $K_D \subseteq [0, 1]$이다.

**2의 증명.** 숫자 $\delta$의 사상은 $[0, 1]$을 $\left[\frac{\delta}{b}, \frac{\delta + 1}{b}\right]$로 보낸다. $\delta$가 $0$부터 $b - 1$까지 변할 때 이 구간들의 합집합은 $[0, 1]$이므로 $\operatorname{Hut}_{\mathbf{f}}([0, 1]) = [0, 1]$이다. $[0, 1]$은 공집합이 아닌 콤팩트 집합이므로 끌개의 유일성에 의해 $K_D = [0, 1]$이다.

**3의 증명.** 사상이 하나이면 끌개는 그 고정점 하나로 된 집합이다. $\frac{t + \delta}{b} = t$의 해는 $t = \frac{\delta}{b - 1}$이다.

**4의 증명.** [[cantor-set-is-null|칸토어의 삼분 집합]]의 $n$단계의 집합을 $C_n$이라 하자. $f_1(t) = \frac{t}{3}$, $f_2(t) = \frac{t + 2}{3}$이고 $C_1 = \left[0, \frac13\right] \cup \left[\frac23, 1\right] = \operatorname{Hut}_{\mathbf{f}}([0, 1])$이다. [[expanding-tent-and-cantor-set|텐트 사상과 칸토어의 삼분 집합]]의 (1)에 의해 $x \in C_{n+1}$인 것은 정확히 $0 \le x \le \frac13$이고 $3x \in C_n$이거나, $\frac23 \le x \le 1$이고 $3x - 2 \in C_n$일 때이다. $C_n \subseteq [0, 1]$이므로 이 조건은 $x \in f_1(C_n)$이거나 $x \in f_2(C_n)$이라는 것과 같다. 곧 $C_{n+1} = \operatorname{Hut}_{\mathbf{f}}(C_n)$이고, 귀납법으로 모든 자연수 $n$에서 $C_n = \operatorname{Hut}_{\mathbf{f}}^n([0, 1])$이다. $\operatorname{Hut}_{\mathbf{f}}([0, 1]) \subseteq [0, 1]$이므로 [[attractor-of-an-iterated-function-system]]의 (4)에 의해 $K_D$는 $[0, 1]$과 모든 $C_n$의 교집합, 곧 칸토어의 삼분 집합이다.

**5의 증명.** $k > m$이면 $d'_k - d_k + (b - 1) \ge 0$이다. [[sum-of-a-series|급수의 합의 기호]]의 (6)의 (iii)에 의해 $\sum_{k=m+1}^{\infty} (b - 1) b^{-k} = b^{-m}$이므로, 같은 항목의 (2)와 (3)에 의해
$$
\begin{aligned}
&\sum_{k=1}^{\infty} d'_k b^{-k} - \sum_{k=1}^{\infty} d_k b^{-k} \\
&\quad = (d'_m - d_m - 1) b^{-m} \\
&\qquad + \sum_{k=m+1}^{\infty} (d'_k - d_k + b - 1) b^{-k}
\end{aligned}
$$
이다. $d'_m - d_m \ge 1$이고 급수의 항이 모두 $0$ 이상이므로 오른쪽은 $0$ 이상이다. 오른쪽이 $0$인 것은 정확히 $d'_m = d_m + 1$이고 급수의 모든 항이 $0$일 때이다(같은 항목의 (4)의 (ii)에 의해 합은 어느 항보다도 작지 않다). $d'_k - d_k = -(b - 1)$인 것은 정확히 $d'_k = 0$이고 $d_k = b - 1$일 때이다.

**6의 증명.** [[convergence-and-completeness-of-rn|ℝⁿ 의 성분별 수렴과 완비성]]의 (1)에 의해 수렴은 성분마다 볼 수 있으므로, (1)의 증명을 두 성분에 쓰면 첫 주장을 얻는다. 두 성분은 (1)에 의해 $[0, 1]$에 드므로 $K_D \subseteq Q$이다. $D = A \times B$이면 $(p_k, q_k) \in D$라는 조건은 $p_k \in A$와 $q_k \in B$를 따로 말한 것과 같으므로, 두 성분은 $K_A$와 $K_B$의 원소를 서로 상관없이 모두 취한다.

**7의 증명.** $y \in Q$이면 $f_i(y)$의 두 성분은 $0$ 이상 $1$ 이하이므로 $\operatorname{Hut}_{\mathbf{f}}(Q) \subseteq Q$이고, [[attractor-of-an-iterated-function-system]]의 (4)에 의해 모든 $n$에서 $K_D \subseteq \operatorname{Hut}_{\mathbf{f}}^n(Q)$이다. [[iterated-function-system]]의 (2)에 의해 $\operatorname{Hut}_{\mathbf{f}}^n(Q)$는 길이 $n$인 낱말 $u$마다의 $f_u(Q)$의 합집합이다. 유한 단계의 식에 의해 $f_u(Q)$는 왼쪽 아래 꼭짓점이
$$
P_u = \sum_{k=1}^{n} b^{-k} \delta_{u_k}
$$
이고 변의 길이가 $b^{-n}$인 닫힌 상자이다.

$u$와 $v$가 길이 $n$인 서로 다른 낱말이라 하자. 두 낱말이 처음으로 다른 자리에서 $\delta_{u_k} \ne \delta_{v_k}$이므로, 두 성분 가운데 하나에서 $u$와 $v$가 주는 길이 $n$인 숫자 열이 다르다. 두 숫자 열의 뒤에 $0$을 끝없이 붙이고 (5)를 쓰자. $b - 1 \ne 0$이므로 (5)의 등호 조건은 성립하지 않고, 두 합은 다르다. 두 합은 모두 $b^{-n}$의 정수배이므로 그 성분에서 $P_u$와 $P_v$는 $b^{-n}$ 이상 떨어져 있다. 따라서 [[closed-box-in-rn]]의 (10)에 의해 $f_u(Q) \cap f_v(Q)$는 공집합이거나 퇴화 닫힌 상자이고, 어느 경우에나 [[set-of-content-zero]]의 (1)에 의해 부피가 $0$이다. 특히 $f_u(Q)$들은 서로 다른 $N^n$개이다. 상자 하나의 부피가 $b^{-2n}$이므로 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (4)에 의해 합집합의 부피는 $N^n b^{-2n}$이다.

$N < b^2$이면 [[geometric-sequence-limit]]의 (1)에 의해 이 부피는 $n$이 커질 때 $0$으로 수렴한다. $K_D$는 부피의 합이 $\left(\frac{N}{b^2}\right)^n$인 유한 개의 닫힌 상자로 덮이므로 부피가 $0$이다. $N = b^2$이면 $D = \{0, \dots, b - 1\} \times \{0, \dots, b - 1\}$이고, (6)과 (2)에 의해 $K_D = Q$이다.
:::

## 예시와 반례

:::example[칸토어의 삼분 집합에 드는 수]
$\frac14$은 칸토어의 삼분 집합에 속합니다. 3진법의 숫자 열이 $0, 2, 0, 2, \dots$인 수는 $\sum_{j=1}^{\infty} 2 \cdot 9^{-j} = \frac{2}{9} \div \frac{8}{9} = \frac14$이고, 숫자가 $0$과 $2$뿐이기 때문입니다. $\frac14$은 어느 단계의 구간의 끝점도 아닙니다. 끝점은 어떤 $n$에 대한 $3^{-n}$의 정수배인데 $\frac14$은 그렇지 않습니다.
:::

:::example[시에르핀스키 양탄자]
$b = 3$, $N = 8$이므로 $n$단계의 넓이는 $\left(\frac89\right)^n$이고 양탄자의 부피는 $0$입니다. 그렇지만 양탄자는 $Q$의 네 변을 모두 포함합니다. 예를 들어 아래쪽 변의 점 $(s, 0)$은 가로 숫자가 $s$의 3진법의 숫자이고 세로 숫자가 모두 $0$인데, $(0, 0)$, $(1, 0)$, $(2, 0)$은 모두 $D$에 있습니다. 가운데 점 $\left(\frac12, \frac12\right)$은 양탄자에 없습니다. $\frac12$의 3진법의 숫자 열은 $1, 1, 1, \dots$ 하나뿐이라서 $(1, 1)$을 피할 수 없습니다.
:::

:::counterexample[숫자 1 을 쓴 수도 들 수 있다]
"3진법으로 쓸 때 숫자 $1$이 나오면 칸토어의 삼분 집합에 들지 않는다"는 말은 틀립니다. $\frac13$은 숫자 열 $1, 0, 0, \dots$으로 쓰이지만 (5)에 의해 $0, 2, 2, \dots$로도 쓰이므로 칸토어의 삼분 집합에 속합니다. (4)가 말하는 것은 숫자 $0$과 $2$만으로 쓰는 방법이 하나라도 있으면 된다는 것입니다.
:::

## 확인 질문

:::check[숫자 0 과 1 만 쓰는 3진법의 수]
$b = 3$이고 $D = \{0, 1\}$일 때 $K_D$는 칸토어의 삼분 집합과 어떤 관계일까요?

---

숫자를 모두 두 배 하면 $0$과 $2$만 쓰는 수가 됩니다. (1)에 의해 $K_D$의 점을 두 배 한 것 전체가 칸토어의 삼분 집합이므로, $K_D$는 칸토어의 삼분 집합을 $\frac12$배로 줄인 것입니다.
:::

:::check[한 줄만 남긴 격자]
$b = 3$이고 $D = \{(0, 1), (1, 1), (2, 1)\}$이면 격자 집합 $K_D$는 무엇일까요?

---

$D = \{0, 1, 2\} \times \{1\}$이므로 (6)에 의해 첫째 성분은 $[0, 1]$ 전체, 둘째 성분은 (3)에 의해 $\frac{1}{2}$입니다. 따라서 $K_D$는 $\left(0, \frac12\right)$과 $\left(1, \frac12\right)$을 잇는 선분입니다.
:::
