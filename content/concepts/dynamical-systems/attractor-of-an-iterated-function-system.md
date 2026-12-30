---
title: 끌개의 존재와 유일성
title_en: Existence and Uniqueness of the Attractor
aliases: [끌개, 축소사상계의 끌개, 허친슨 정리, 콜라주 정리, attractor, Hutchinson theorem, collage theorem]
kind: theorem
field: dynamical-systems
msc: ["28A80", "54E50"]
level: undergrad
summary: 축소사상계마다 허친슨 연산자로 변하지 않는 공집합이 아닌 콤팩트 집합이 정확히 하나 있고, 어떤 콤팩트 집합에서 출발해 연산자를 되풀이해도 그 집합으로 수렴한다. 끌개를 주소 사상의 상, 감소열의 교집합, 고정점들의 폐포로도 나타낸다.
requires: [iterated-function-system, hausdorff-distance, address-map, space-of-infinite-sequences-of-letters, probability-on-infinite-sequences, geometric-sequence-limit, continuous-image-of-compact, completeness-of-hausdorff-distance, limit-unique-in-hausdorff, diameter, closure-in-a-metric-space]
proof: full
sources:
  - ref: lesniak-snigireva-strobin-ifs-manual
    loc: "Theorem 2.13 (p.6), Theorem 3.7 (ii), (v) (p.10–11)"
    checked: original
    note: "Theorem 2.13 은 완비 거리공간의 축소 사상 유한 개에서 (1)의 존재와 유일성, (2)의 수렴을 진술하고, 콤팩트 집합의 공간에서 바나흐 고정점 정리를 쓰면 얻는다고 적는다. 이 항목은 콤팩트 집합의 공간이 완비라는 것을 쓰지 않고 주소 사상의 상으로 끌개를 만든다. Theorem 3.7 (ii)는 주소 사상의 상이 끌개라는 것, (v)는 끌개가 낱말마다의 합성의 고정점 전체의 폐포라는 것으로 (6)과 같고, 둘 다 더 넓은 위상적인 축소 조건에서 진술한다."
  - ref: barnsley-vince-chaos-game
    loc: "Definition 2, Lemma 2 (p.6)"
    checked: original
    note: "Definition 2 는 끌개를, 허친슨 연산자로 변하지 않고 자신을 담는 어떤 열린집합의 공집합이 아닌 모든 콤팩트 부분집합을 끌어당기는, 공집합이 아닌 콤팩트 집합으로 정의한다. 축소 사상만으로 된 계에서는 (2)에 의해 이 항목의 끌개가 공간 전체를 그런 열린집합으로 삼아 이 정의를 만족한다. Lemma 2 는 콤팩트 집합의 감소열이 교집합으로 수렴한다는 것이다. (4)의 증명은 이것과 같은 진술인 하우스도르프 거리의 완비성 항목의 (2)를 쓴다."
  - ref: shmerkin-projections-of-fractals
    loc: "2절 (p.2)"
    checked: original
    note: "2절은 유클리드 공간의 축소사상계의 끌개를 (1)의 성질로 소개하고, 같은 길이의 낱말마다의 합성으로 이루어진 계가 같은 끌개를 갖는다는 것((7))을 적는다. 증명은 적지 않는다."
  - ref: michelucci-hausdorff-examples
    loc: "Definition 3.3 (p.11)"
    checked: original
    note: "축소사상계의 허친슨 연산자로 변하지 않는 공집합이 아닌 콤팩트 집합이 하나뿐이라고 적고 그것을 끌개라 부른다. (1)의 내용이고, 증명은 적지 않는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbf{f} = (f_1, \dots, f_N)$은 공집합이 아닌 완비 거리공간 $(X, d)$ 위의 축소사상계이고, $c$, $f_u$, $c_u$, $\operatorname{Hut}_{\mathbf{f}}$는 [[iterated-function-system|축소사상계와 허친슨 연산자]]의 것이다. $\mathscr{K}(X)$와 $\operatorname{hdist}$는 [[hausdorff-distance|하우스도르프 거리]], $\operatorname{adr}$는 [[address-map|주소 사상]]의 것이고, $S = \{1, \dots, N\}$, $S^n$, $S^{\mathbb{N}}$, 낱말 $u$로 시작하는 열 전체의 집합 $[u]$는 [[space-of-infinite-sequences-of-letters|유한 개 글자의 무한 열의 공간]]과 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 것이다.

1. (존재와 유일성) $K = \operatorname{adr}(S^{\mathbb{N}})$은 $\mathscr{K}(X)$의 원소이고 $\operatorname{Hut}_{\mathbf{f}}(K) = K$이다. $A \in \mathscr{K}(X)$이고 $\operatorname{Hut}_{\mathbf{f}}(A) = A$이면 $A = K$이다. 이 $K$를 $\mathbf{f}$의 **끌개**(attractor)라 한다.
2. (수렴) $A \in \mathscr{K}(X)$이고 $n$이 $0$ 이상인 정수이면
   $$
   \begin{aligned}
   &\operatorname{hdist}\bigl(\operatorname{Hut}_{\mathbf{f}}^n(A), K\bigr) \\
   &\quad \le c^n \operatorname{hdist}(A, K)
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{Hut}_{\mathbf{f}}^n(A)$는 $\operatorname{hdist}$로 $K$에 수렴한다.
3. (한 번만 적용해 보고 어림하기) $A \in \mathscr{K}(X)$이면
   $$
   \begin{aligned}
   &\operatorname{hdist}(A, K) \\
   &\quad \le \frac{\operatorname{hdist}\bigl(A, \operatorname{Hut}_{\mathbf{f}}(A)\bigr)}{1 - c}
   \end{aligned}
   $$
   이다.
4. (바깥에서 줄이기) $A \in \mathscr{K}(X)$이고 $\operatorname{Hut}_{\mathbf{f}}(A) \subseteq A$이면 $\operatorname{Hut}_{\mathbf{f}}^{n+1}(A) \subseteq \operatorname{Hut}_{\mathbf{f}}^n(A)$이고
   $$
   K = \bigcap_{n=0}^{\infty} \operatorname{Hut}_{\mathbf{f}}^n(A)
   $$
   이다. 특히 $K \subseteq A$이다.
5. (조각) 모든 낱말 $u$에서 $f_u(K) = \operatorname{adr}([u])$이고 $\operatorname{diam} f_u(K) \le c_u \operatorname{diam} K$이다. $0$ 이상인 모든 정수 $n$에서
   $$
   K = \bigcup_{u \in S^n} f_u(K)
   $$
   이다.
6. (고정점의 조밀) 길이 $1$ 이상인 낱말 $u$마다 $f_u$의 하나뿐인 고정점은 $K$에 들고, 이 고정점들 전체의 집합의 폐포는 $K$이다.
7. (여러 번을 한 번으로) $m$이 자연수이면 $S^m$의 원소 $u$마다의 $f_u$ 전체는, 어떤 차례로 번호를 붙여도 축소 상수 $c_u$와 함께 축소사상계이고 그 끌개는 $K$이다.
:::

:::english
$\mathbf{f} = (f_1, \dots, f_N)$ is an iterated function system on a nonempty complete metric space $(X, d)$, and $c$, $f_u$, $c_u$ and $\operatorname{Hut}_{\mathbf{f}}$ are as in the entry on iterated function systems. $\mathscr{K}(X)$ and $\operatorname{hdist}$ are as in the entry on the Hausdorff distance and $\operatorname{adr}$ is as in the entry on the address map; $S = \{1, \dots, N\}$, $S^n$, $S^{\mathbb{N}}$, and the set $[u]$ of all sequences beginning with the word $u$ are as in the entries on the space of infinite sequences of letters and on probability on that space.

1. (Existence and uniqueness) $K = \operatorname{adr}(S^{\mathbb{N}})$ is an element of $\mathscr{K}(X)$ and $\operatorname{Hut}_{\mathbf{f}}(K) = K$. If $A \in \mathscr{K}(X)$ and $\operatorname{Hut}_{\mathbf{f}}(A) = A$, then $A = K$. This $K$ is called the **attractor** of $\mathbf{f}$.
2. (Convergence) If $A \in \mathscr{K}(X)$ and $n \ge 0$ is an integer, then
   $$
   \begin{aligned}
   &\operatorname{hdist}\bigl(\operatorname{Hut}_{\mathbf{f}}^n(A), K\bigr) \\
   &\quad \le c^n \operatorname{hdist}(A, K).
   \end{aligned}
   $$
   Hence $\operatorname{Hut}_{\mathbf{f}}^n(A)$ converges to $K$ for $\operatorname{hdist}$.
3. (Estimating after a single application) If $A \in \mathscr{K}(X)$, then
   $$
   \begin{aligned}
   &\operatorname{hdist}(A, K) \\
   &\quad \le \frac{\operatorname{hdist}\bigl(A, \operatorname{Hut}_{\mathbf{f}}(A)\bigr)}{1 - c}.
   \end{aligned}
   $$
4. (Shrinking from outside) If $A \in \mathscr{K}(X)$ and $\operatorname{Hut}_{\mathbf{f}}(A) \subseteq A$, then $\operatorname{Hut}_{\mathbf{f}}^{n+1}(A) \subseteq \operatorname{Hut}_{\mathbf{f}}^n(A)$ and
   $$
   K = \bigcap_{n=0}^{\infty} \operatorname{Hut}_{\mathbf{f}}^n(A).
   $$
   In particular $K \subseteq A$.
5. (Pieces) For every word $u$, $f_u(K) = \operatorname{adr}([u])$ and $\operatorname{diam} f_u(K) \le c_u \operatorname{diam} K$. For every integer $n \ge 0$,
   $$
   K = \bigcup_{u \in S^n} f_u(K).
   $$
6. (Density of fixed points) For each word $u$ of length at least $1$ the unique fixed point of $f_u$ lies in $K$, and the closure of the set of all these fixed points is $K$.
7. (Several steps as one) If $m$ is a natural number, the maps $f_u$ for $u \in S^m$, numbered in any order and taken with the contraction constants $c_u$, form an iterated function system whose attractor is $K$.
:::

## 직관

축소 복사기 $N$대에 그림을 넣고 나온 그림을 다시 넣는 일을 되풀이하면, 처음에 무엇을 넣었는지는 점점 중요하지 않게 됩니다. 고양이 그림을 넣어도 점 하나를 넣어도 $n$번 뒤에는 아주 작게 줄어든 조각들이 놓일 뿐이고, 조각들이 놓이는 자리는 복사기들만으로 정해집니다. 그 자리들의 극한이 끌개입니다. (2)는 처음 그림의 흔적이 한 번마다 $c$배 이하로 줄어든다는 것을 말합니다.

존재는 주소로 봅니다. 가능한 모든 주소의 점을 모으면, 첫 글자가 $i$인 주소의 점들은 전체를 $f_i$로 옮긴 것과 같습니다. 그래서 전체는 자신을 옮긴 $N$개의 합집합입니다. 주소 전체의 공간이 콤팩트이므로 그 상도 콤팩트입니다.

(3)은 거꾸로 쓰는 어림입니다. 만들고 싶은 그림 $A$가 있을 때, $A$를 줄인 조각 몇 개를 모아 $A$와 비슷한 그림을 만들 수 있으면 그 축소 사상들의 끌개도 $A$와 비슷합니다. 끌개를 직접 그려 보지 않고도 얼마나 비슷한지를 알 수 있습니다.

유일성은 콤팩트하고 공집합이 아닌 집합 안에서만 말합니다. $\emptyset$은 언제나 허친슨 연산자로 변하지 않습니다. 축소 사상들의 상이 합쳐서 $X$를 덮으면 $X$ 자신도 변하지 않으므로, $X$가 콤팩트가 아닐 때에는 콤팩트라는 조건을 뺄 수 없습니다.

## 증명

:::idea
끌개를 주소 사상의 상으로 만들면 존재는 콤팩트 집합의 연속 상에 관한 정리에서 나온다. 유일성과 수렴은 허친슨 연산자가 하우스도르프 거리를 $c$배 이하로 줄인다는 것 하나에서 나온다. 감소열에 관한 (4)는 콤팩트 집합의 감소열이 교집합으로 수렴한다는 것과 극한이 하나뿐이라는 것을 합친 것이다.
:::

:::hint
$S^{\mathbb{N}}$의 모든 열은 첫 글자 $i$와 나머지 열 $x$로 $ix$로 쓰인다. $\operatorname{adr}(ix)$는 무엇인가?
:::

:::hint
$\operatorname{Hut}_{\mathbf{f}}(A) = A$이고 $\operatorname{Hut}_{\mathbf{f}}(K) = K$이면 $\operatorname{hdist}(A, K)$와 $c \operatorname{hdist}(A, K)$ 가운데 어느 것이 큰가?
:::

:::proof
"축소사상계 (1)"처럼 쓴 것은 [[iterated-function-system]]의 번호, "주소 (1)"처럼 쓴 것은 [[address-map]]의 번호이다. $0 \le c < 1$이므로 [[geometric-sequence-limit]]의 (1)에 의해 $c^n$은 $0$으로 수렴한다.

**1의 증명.** $S^{\mathbb{N}}$은 공집합이 아니고 [[space-of-infinite-sequences-of-letters]]의 (5)에 의해 콤팩트이며, $\operatorname{adr}$는 주소 (3)에 의해 연속이다. 따라서 $K$는 [[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (1)에 의해 콤팩트이고 공집합이 아니다. 주소 (2)에 의해 모든 글자 $i$와 $x \in S^{\mathbb{N}}$에서 $f_i(\operatorname{adr}(x)) = \operatorname{adr}(ix) \in K$이므로 $\operatorname{Hut}_{\mathbf{f}}(K) \subseteq K$이다. 거꾸로 $y \in S^{\mathbb{N}}$은 첫 글자 $i = y_1$과 $x_k = y_{k+1}$로 정한 열 $x$에 대하여 $y = ix$이므로 $\operatorname{adr}(y) = f_i(\operatorname{adr}(x)) \in \operatorname{Hut}_{\mathbf{f}}(K)$이다. 따라서 $\operatorname{Hut}_{\mathbf{f}}(K) = K$이다.

$A \in \mathscr{K}(X)$이고 $\operatorname{Hut}_{\mathbf{f}}(A) = A$이면 축소사상계 (1)에 의해
$$
\begin{aligned}
&\operatorname{hdist}(A, K) \\
&\quad = \operatorname{hdist}\bigl(\operatorname{Hut}_{\mathbf{f}}(A), \operatorname{Hut}_{\mathbf{f}}(K)\bigr) \\
&\quad \le c \operatorname{hdist}(A, K)
\end{aligned}
$$
이다. $c < 1$이므로 $\operatorname{hdist}(A, K) = 0$이고, $\operatorname{hdist}$는 거리이므로 $A = K$이다.

**2의 증명.** $n$에 대한 귀납법으로 보인다. $n = 0$이면 양쪽이 같다. $\operatorname{Hut}_{\mathbf{f}}(K) = K$이므로 축소사상계 (1)에 의해
$$
\begin{aligned}
&\operatorname{hdist}\bigl(\operatorname{Hut}_{\mathbf{f}}^{n+1}(A), K\bigr) \\
&\quad \le c \operatorname{hdist}\bigl(\operatorname{Hut}_{\mathbf{f}}^n(A), K\bigr)
\end{aligned}
$$
이고, 귀납 가정을 쓰면 $n + 1$에서도 성립한다. $c^n$이 $0$으로 수렴하므로 수렴한다.

**3의 증명.** 삼각부등식과 축소사상계 (1)에 의해
$$
\begin{aligned}
&\operatorname{hdist}(A, K) \\
&\quad \le \operatorname{hdist}\bigl(A, \operatorname{Hut}_{\mathbf{f}}(A)\bigr) \\
&\qquad + \operatorname{hdist}\bigl(\operatorname{Hut}_{\mathbf{f}}(A), \operatorname{Hut}_{\mathbf{f}}(K)\bigr) \\
&\quad \le \operatorname{hdist}\bigl(A, \operatorname{Hut}_{\mathbf{f}}(A)\bigr) \\
&\qquad + c \operatorname{hdist}(A, K)
\end{aligned}
$$
이다. 마지막 항을 왼쪽으로 옮기고 $1 - c > 0$으로 나누면 된다.

**4의 증명.** $B \subseteq B'$이면 $\operatorname{Hut}_{\mathbf{f}}(B) \subseteq \operatorname{Hut}_{\mathbf{f}}(B')$이다. $\operatorname{Hut}_{\mathbf{f}}(A) \subseteq A$의 양쪽에 연산자를 $n$번 적용하면 $\operatorname{Hut}_{\mathbf{f}}^{n+1}(A) \subseteq \operatorname{Hut}_{\mathbf{f}}^n(A)$이다. 축소사상계 (1)에 의해 이것은 $\mathscr{K}(X)$의 원소들의 감소열이므로, [[completeness-of-hausdorff-distance|하우스도르프 거리의 완비성]]의 (2)에 의해 교집합 $\bigcap_{n=0}^{\infty} \operatorname{Hut}_{\mathbf{f}}^n(A)$로 수렴한다. (2)에 의해 이 수열은 $K$로도 수렴하고, 거리공간에서 극한은 하나뿐이므로([[limit-unique-in-hausdorff]]의 (1)) 교집합은 $K$이다. $n = 0$인 집합이 $A$이므로 $K \subseteq A$이다.

**5의 증명.** 길이 $n$인 낱말 $u$로 시작하는 열은 $x \in S^{\mathbb{N}}$에 대한 $ux$ 전체이므로 주소 (2)에 의해 $\operatorname{adr}([u]) = \{f_u(\operatorname{adr}(x)) : x \in S^{\mathbb{N}}\} = f_u(K)$이다. $f_u$는 $c_u$-립시츠이므로 $p, q \in K$에서 $d(f_u(p), f_u(q)) \le c_u \operatorname{diam} K$이고, [[diameter]]의 (2)의 (iii)에 의해 지름의 부등식을 얻는다. 마지막 식은 $K = \operatorname{Hut}_{\mathbf{f}}^n(K)$와 축소사상계 (2)에서 나온다.

**6의 증명.** 주소 (4)에 의해 $f_u$의 하나뿐인 고정점은 $\operatorname{adr}(u^{\infty}) \in K$이다. 이 점들 전체의 집합을 $P$라 하면 $P \subseteq K$이고 $K$는 닫힌집합이므로 $\overline{P} \subseteq K$이다. 거꾸로 $p = \operatorname{adr}(x) \in K$이고 $\varepsilon > 0$이라 하자. 자연수 $n$에 대하여 $u = x_1 \cdots x_n$이라 하면 $x$와 $u^{\infty}$의 처음 $n$글자가 같으므로, $a \in X$를 하나 잡아 주소 (3)을 쓰면 $p$와 $\operatorname{adr}(u^{\infty})$ 사이의 거리는 $c^n$에 $n$과 상관없는 수를 곱한 것 이하이다. $n$이 충분히 크면 이 거리가 $\varepsilon$보다 작으므로 [[closure-in-a-metric-space|거리공간의 폐포에 관한 정리]]의 (1)에 의해 $p \in \overline{P}$이다.

**7의 증명.** $S^m$은 공집합이 아닌 유한집합이고, 축소사상계 (2)에 의해 $u \in S^m$이면 $f_u$는 $c_u$-립시츠이며 $0 \le c_u \le c^m < 1$이다. 따라서 $f_u$($u \in S^m$)들은 축소사상계이다. 그 허친슨 연산자는 $A \subseteq X$를 $\bigcup_{u \in S^m} f_u(A)$로 보내고, 이것은 축소사상계 (2)에 의해 $\operatorname{Hut}_{\mathbf{f}}^m(A)$이다. $\operatorname{Hut}_{\mathbf{f}}^m(K) = K$이므로 (1)의 유일성을 이 계에 쓰면 그 끌개는 $K$이다.
:::

## 예시와 반례

:::example[유한집합은 모두 끌개이다]
$p_1, \dots, p_N$이 $X$의 점이고 $f_i$가 모든 점을 $p_i$로 보내는 사상이면, 공집합이 아닌 모든 $A$에서 $\operatorname{Hut}_{\mathbf{f}}(A) = \{p_1, \dots, p_N\}$입니다. 따라서 끌개는 $\{p_1, \dots, p_N\}$입니다. 끌개라고 해서 언제나 복잡한 모양인 것은 아닙니다.
:::

:::example[선분에서 출발한 어림]
$X = \mathbb{R}$에서 $f_1(x) = \frac{x}{3}$, $f_2(x) = \frac{x + 2}{3}$이고 $A = [0, 1]$이라 합시다. $\operatorname{Hut}_{\mathbf{f}}(A) = \left[0, \frac13\right] \cup \left[\frac23, 1\right]$이고, $A$의 점 가운데 여기서 가장 먼 것은 $\frac12$이므로 $\operatorname{hdist}(A, \operatorname{Hut}_{\mathbf{f}}(A)) = \frac16$입니다. (3)에 의해 $\operatorname{hdist}(A, K) \le \frac16 \div \frac23 = \frac14$입니다.

실제 값은 $\frac16$입니다. $\operatorname{Hut}_{\mathbf{f}}(A) \subseteq A$이므로 (4)에 의해 $K \subseteq \operatorname{Hut}_{\mathbf{f}}(A)$이고, $\frac13$과 $\frac23$은 $K$에 속합니다. $1$과 $0$이 $f_2$와 $f_1$의 고정점이고 $\frac13 = f_1(1)$, $\frac23 = f_2(0)$이기 때문입니다. 따라서 $\frac12$에서 $K$까지의 거리는 $\frac16$이고, 다른 점에서는 이보다 멀지 않습니다. $\left[0, \frac13\right]$의 점은 $0$이나 $\frac13$에서 $\frac16$ 안에 있고, 나머지도 마찬가지입니다.
:::

:::counterexample[콤팩트가 아닌 집합까지 넣으면 유일하지 않다]
같은 축소사상계에서 $f_1$과 $f_2$는 $\mathbb{R}$에서 $\mathbb{R}$로의 전단사이므로 $\operatorname{Hut}_{\mathbf{f}}(\mathbb{R}) = \mathbb{R}$입니다. $\operatorname{Hut}_{\mathbf{f}}(\emptyset) = \emptyset$이고, 유리수 전체의 집합도 $\operatorname{Hut}_{\mathbf{f}}(\mathbb{Q}) = \mathbb{Q}$입니다. 허친슨 연산자로 변하지 않는 집합은 여럿이지만, 공집합이 아닌 콤팩트 집합은 끌개 하나뿐입니다.
:::

## 확인 질문

:::check[연산자를 적용하면 커지는 집합]
$A \in \mathscr{K}(X)$이고 $A \subseteq \operatorname{Hut}_{\mathbf{f}}(A)$이면 $A \subseteq K$일까요?

---

그렇습니다. 연산자를 되풀이하면 모든 $n$에서 $A \subseteq \operatorname{Hut}_{\mathbf{f}}^n(A)$입니다. $a \in A$에서 $K$까지의 거리는 $\operatorname{hdist}(\operatorname{Hut}_{\mathbf{f}}^n(A), K)$ 이하이고, 이것은 (2)에 의해 $0$으로 수렴합니다. $K$는 닫힌집합이므로 $a \in K$입니다.
:::

:::check[사상을 하나 더한 계의 끌개]
$\mathbf{f}$에 축소 사상 $f_{N+1}$을 더해 만든 축소사상계의 끌개 $K'$은 $K$를 포함할까요?

---

포함합니다. $K = \operatorname{Hut}_{\mathbf{f}}(K)$는 $K$에 새 연산자를 적용한 집합의 부분집합이므로, 앞의 확인 질문과 같은 까닭으로 $K \subseteq K'$입니다. $f_{N+1}(K) \subseteq K$이면 $K$가 새 연산자로도 변하지 않으므로 $K' = K$입니다.
:::
