---
title: 평면 다이어그램에서는 연결수가 대칭이다
title_en: Linking Numbers of Planar Diagrams Are Symmetric
aliases: [연결수의 대칭성, 평면 다이어그램의 연결수, symmetry of the linking number, linking number of a planar diagram]
kind: theorem
field: low-dimensional-topology
msc: ["57K10"]
level: undergrad
summary: 평면 다이어그램에서는 서로 다른 두 성분의 연결수 둘이 같다. 한 성분의 면 번호를 다른 성분을 따라 한 바퀴 더하면 증명된다. 연결수는 동치에서 변하지 않으므로, 두 연결수가 다른 다이어그램은 어떤 평면 다이어그램과도 동치가 아니다.
requires: [set, set-operations, function, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, orbits-of-a-permutation, transposition-changes-orbit-count, sum-over-a-finite-set, prime-number, well-ordering-principle, even-and-odd, link-diagram, link-diagram-examples, equivalence-of-link-diagrams, mirror-reverse-crossing-change, components-and-moves, linking-number, linking-number-examples, faces-of-a-diagram, planar-diagram, face-numbering]
proof: full
sources:
  - ref: boden-virtual-knot-groups
    loc: "7절, p. 25; 5절, p. 16"
    checked: original
    note: "출처는 두꺼운 곡면 안의 두 매듭 J, K 에 대하여 두 순서로 잰 연결수의 차가 J 와 K 를 곡면에 내린 두 곡선이 만나는 점을 부호를 붙여 센 수(intersection number)라고 적고, 그래서 'the linking number need not be symmetric' 이라고 덧붙인다. (1)은 이 차가 평면 다이어그램에서 0 이라는 말이다. 이 항목은 곡면과 호몰로지 대신 면 번호를 한 성분을 따라 더하는 증명을 썼다. 면 번호는 출처 16쪽의 원판의 번호에 해당한다."
  - ref: goussarov-polyak-viro-virtual-knots
    loc: "1.7, p. 7"
    checked: original
    note: "출처는 성분이 둘인 연환에 'two independent versions of the linking number' 가 있다고 적는다. 앞뒤 문장은 고전적인 이론보다 풍부한 예로 이것을 든다. (1)과 (3)은 평면 다이어그램과 그것에 동치인 다이어그램에서 두 수가 같다는 것이다."
  - ref: przytycki-3-coloring
    loc: "Definition 0.1, p. 1; Example 0.4, p. 2"
    checked: original
    note: "출처의 'global linking number' 는 서로 다른 성분 사이의 교차점의 부호의 합의 절반이다. 성분이 둘인 평면 다이어그램에서는 (2)의 (i)에 의해 이 절반이 연결수와 같다. 출처는 Example 0.4 에서 이 수로 두 호프 연환과 성분이 둘인 자명한 연환을 가른다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$D = (C, \varepsilon, \nu, k)$가 [[link-diagram|연환 다이어그램]]이라 하자. 통과 $c_o$, $c_u$와 부호 $\varepsilon_c$는 그 항목의 것이고, 성분의 집합 $\operatorname{Comp}(D)$는 [[components-and-moves|성분은 움직임으로 옮겨진다]], $C_{X,Y}(D)$와 연결수 $\operatorname{lk}_{X,Y}(D)$는 [[linking-number|두 성분의 연결수]], 동치 $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]], 평면은 [[planar-diagram|평면 다이어그램]]의 뜻이다. $X$, $Y$는 $D$의 서로 다른 성분이다.

1. (대칭) $D$가 평면이면 $\operatorname{lk}_{X,Y}(D) = \operatorname{lk}_{Y,X}(D)$이다.
2. (두 성분 사이의 교차점) $D$가 평면이라 하자.
   - (i) $2\operatorname{lk}_{X,Y}(D)$는 $X$와 $Y$ 사이의 교차점의 부호를 모두 더한 것이다. 곧
     $$
     \begin{aligned}
     &2\operatorname{lk}_{X,Y}(D) \\
     &\ = \sum_{c \in C_{X,Y}(D) \cup C_{Y,X}(D)} \varepsilon_c
     \end{aligned}
     $$
     이다.
   - (ii) $X$와 $Y$ 사이의 교차점의 개수 $|C_{X,Y}(D) \cup C_{Y,X}(D)|$는 짝수이다.
   - (iii) $X$와 $Y$ 사이의 모든 교차점에서 $X$가 위로 지나면 $\operatorname{lk}_{X,Y}(D) = \operatorname{lk}_{Y,X}(D) = 0$이다.
3. (평면 다이어그램과 동치인 다이어그램) $D$가 어떤 평면 다이어그램과 동치이면, $D$가 평면이 아니어도 $\operatorname{lk}_{X,Y}(D) = \operatorname{lk}_{Y,X}(D)$이다. 따라서 $\operatorname{lk}_{X,Y}(D) \ne \operatorname{lk}_{Y,X}(D)$인 두 성분 $X$, $Y$가 있는 다이어그램 $D$는 어떤 평면 다이어그램과도 동치가 아니다.

증명에서 정수의 계산은 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙을, 짝수와 홀수, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]를 쓴다.
:::

:::english
Let $D = (C, \varepsilon, \nu, k)$ be a link diagram and let $X$, $Y$ be distinct components of $D$. The sets $C_{X,Y}(D)$ and the linking numbers $\operatorname{lk}_{X,Y}(D)$ are as in the entry on linking numbers.

1. If $D$ is planar, then $\operatorname{lk}_{X,Y}(D) = \operatorname{lk}_{Y,X}(D)$.
2. Let $D$ be planar.
   - (i) $2\operatorname{lk}_{X,Y}(D)$ is the sum of the signs of all crossings between $X$ and $Y$, that is, the sum of $\varepsilon_c$ over $c \in C_{X,Y}(D) \cup C_{Y,X}(D)$.
   - (ii) The number of crossings between $X$ and $Y$ is even.
   - (iii) If $X$ passes over at every crossing between $X$ and $Y$, then $\operatorname{lk}_{X,Y}(D) = \operatorname{lk}_{Y,X}(D) = 0$.
3. If $D$ is equivalent to some planar diagram, then $\operatorname{lk}_{X,Y}(D) = \operatorname{lk}_{Y,X}(D)$, even if $D$ itself is not planar. Hence a diagram $D$ having two components $X$, $Y$ with $\operatorname{lk}_{X,Y}(D) \ne \operatorname{lk}_{Y,X}(D)$ is not equivalent to any planar diagram.
:::

## 직관

등고선이 그려진 지도 위를 걷는다고 합시다. 어디를 어떻게 걷든 처음 자리로 돌아오면, 올라간 높이의 합과 내려간 높이의 합이 같습니다. 이 증명에서 높이는 $X$의 면 번호입니다. $X$를 왼쪽에서 오른쪽으로 건너면 1 올라가고, 오른쪽에서 왼쪽으로 건너면 1 내려갑니다.

이제 $Y$를 따라 한 바퀴 걷습니다. 높이는 $X$를 건널 때만 바뀝니다. $Y$가 아래로 건너는 교차점에서는 높이가 $-\varepsilon_c$만큼, 위로 건너는 교차점에서는 $+\varepsilon_c$만큼 바뀝니다. 부호가 다른 까닭은, 교차점의 부호가 같을 때 위로 건너는 사람과 아래로 건너는 사람이 $X$를 서로 반대쪽에서 만나기 때문입니다. 첫째 것을 모두 더하면 $-\operatorname{lk}_{X,Y}$, 둘째 것을 모두 더하면 $\operatorname{lk}_{Y,X}$입니다. 한 바퀴 돌아 높이가 제자리로 오므로 둘의 합은 $0$입니다.

평면이라는 가정은 높이가 있다는 데에만 쓰입니다. 가상 호프 연환 (O1+)(U1+)에서는 둘째 성분이 첫째 성분을 딱 한 번 건너고 제자리로 돌아옵니다. 높이가 있다면 한 번 바뀐 높이가 그대로 처음 높이와 같아야 하므로, 이 다이어그램에는 첫째 성분의 면 번호가 없습니다.

(3)에서 연결수는 어려운 물음에 답합니다. 평면이 아닌 다이어그램도 움직이면 평면이 될 수 있습니다. 그러니 다이어그램 하나를 보고 평면이 아니라고 해서, 동치인 것 가운데에도 평면인 것이 없다고 말할 수는 없습니다. 연결수가 다르면 그렇게 말할 수 있습니다. 거꾸로 두 연결수가 같다는 것에서 평면 다이어그램과 동치라는 결론은 (3)에 없습니다. 성분이 하나인 다이어그램에서는 비교할 연결수가 아예 없습니다.

## 증명

:::idea
성분 $X$ 하나의 면 번호 $f$를 잡는다. $Y$의 통과마다 그 통과에서 나가는 변과 들어오는 변의 오른쪽 면의 번호의 차를 보면, $Y$ 전체에서 더한 것이 $0$이다. 그 차는 교차점의 부호로 정해지고, 더한 것은 두 연결수의 차가 된다.
:::

:::hint
$q$가 $Y$의 통과 전체를 움직일 때 $\nu^{-1}(q)$도 $Y$의 통과 전체를 한 번씩 움직입니다.
:::

:::hint
[[face-numbering|평면 다이어그램의 면 번호]]의 (5)의 (i)과 (ii)에 $\{X\}$의 면 번호를 넣어 보세요.
:::

:::proof
**(1)** $X$나 $Y$가 교차점 없는 원이면 [[linking-number|두 성분의 연결수]]의 (1)에 의해 두 연결수가 모두 $0$이다. 이제 $X$와 $Y$가 모두 $\nu$의 궤도라 하자. 통과 $p$가 $X$에 들면 $g(p) = 1$, 아니면 $g(p) = 0$으로 둔다. $D$가 평면이므로 [[face-numbering|평면 다이어그램의 면 번호]]의 (4)에 의해 $\{X\}$의 면 번호 $f$가 있다. 통과 $q$에 대하여
$$
\begin{aligned}
d(q) = {} & f(\operatorname{fr}(q)) \\
& - f(\operatorname{fr}(\nu^{-1}(q)))
\end{aligned}
$$
로 둔다.

[[orbits-of-a-permutation|치환의 궤도]]의 (2)에 의해 $q \in Y$인 것과 $\nu^{-1}(q) \in Y$인 것은 같으므로, $q$에 $\nu^{-1}(q)$를 대응시키는 함수는 $Y$에서 $Y$로의 전단사이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 4의 (i)과 3에 의해
$$
\begin{aligned}
&\sum_{q \in Y} d(q) \\
&\ = \sum_{q \in Y} f(\operatorname{fr}(q)) - \sum_{q \in Y} f(\operatorname{fr}(\nu^{-1}(q))) \\
&\ = 0
\end{aligned}
$$
이다.

왼쪽의 합을 다르게 센다. 평면 다이어그램의 면 번호의 (5)에 의해, $q = c_u$이면 $d(q) = -\varepsilon_c\,g(c_o)$이고 $q = c_o$이면 $d(q) = \varepsilon_c\,g(c_u)$이다. $q \in Y$라 하자.

- $q = c_u$일 때, $c_o \in X$이면 $d(q) = -\varepsilon_c$이고 아니면 $d(q) = 0$이다. $c_u \in Y$이고 $c_o \in X$인 $c$ 전체는 $C_{X,Y}(D)$이다.
- $q = c_o$일 때, $c_u \in X$이면 $d(q) = \varepsilon_c$이고 아니면 $d(q) = 0$이다. $c_o \in Y$이고 $c_u \in X$인 $c$ 전체는 $C_{Y,X}(D)$이다.

$X \ne Y$이므로 $Y$의 자기 교차점은 두 경우 모두 $d(q) = 0$인 쪽에 든다. $Y$를 아래 통과 전체와 위 통과 전체로 나누고, 값이 $0$인 항을 빼고, 남은 통과를 그 교차점으로 바꾸어 더하면, 유한집합 위의 합의 5와 3에 의해
$$
\begin{aligned}
&\sum_{q \in Y} d(q) \\
&\ = -\sum_{c \in C_{X,Y}(D)} \varepsilon_c + \sum_{c \in C_{Y,X}(D)} \varepsilon_c \\
&\ = -\operatorname{lk}_{X,Y}(D) + \operatorname{lk}_{Y,X}(D)
\end{aligned}
$$
이다. 이것이 $0$이므로 두 연결수는 같다.

**(2)** $c \in C_{X,Y}(D)$이면 $c_o \in X$이고 $c \in C_{Y,X}(D)$이면 $c_o \in Y$이다. $X$와 $Y$는 서로소이므로 $C_{X,Y}(D)$와 $C_{Y,X}(D)$도 서로소이다. 따라서 (i)의 오른쪽은 $\operatorname{lk}_{X,Y}(D) + \operatorname{lk}_{Y,X}(D)$이고, (1)에 의해 $2\operatorname{lk}_{X,Y}(D)$이다. (ii) 합집합의 교차점 가운데 부호가 $-1$인 것이 $b$개, 모두 $n$개이면 부호의 합은 $n - 2b$이다. (i)에 의해 $n = 2\operatorname{lk}_{X,Y}(D) + 2b$이므로 $n$은 짝수이다. (iii) 가정은 $C_{Y,X}(D) = \emptyset$이라는 것이다. 그러면 $\operatorname{lk}_{Y,X}(D) = 0$이고 (1)에 의해 $\operatorname{lk}_{X,Y}(D) = 0$이다.

**(3)** $D \sim E$이고 $E$가 평면이라 하자. [[components-and-moves|성분은 움직임으로 옮겨진다]]의 (3)에 의해 $D$에서 $E$로의 따라가는 대응 $\theta$가 있고, $\theta$는 전단사이므로 $\theta(X) \ne \theta(Y)$이다. 두 성분의 연결수의 (2)의 (ii)와 이 항목의 (1)에 의해
$$
\begin{aligned}
\operatorname{lk}_{X,Y}(D) &= \operatorname{lk}_{\theta(X), \theta(Y)}(E) \\
&= \operatorname{lk}_{\theta(Y), \theta(X)}(E) \\
&= \operatorname{lk}_{Y,X}(D)
\end{aligned}
$$
이다. 둘째 문장은 첫째 문장의 대우이다.
:::

## 예시와 반례

:::example[호프 연환을 따라 걷기]
[[link-diagram-examples|호프 연환]] (O1+ U2+)(O2+ U1+)은 평면입니다. 첫째 성분을 $X$, 둘째 성분을 $Y$라 합시다. $Y$를 따라 걸으면 교차점 2를 위로 지나면서 $X$의 면 번호가 $1$ 커지고, 교차점 1을 아래로 지나면서 $1$ 작아집니다. 두 연결수는 모두 $1$이고, $X$와 $Y$ 사이의 교차점 둘의 부호의 합은 $2 = 2 \cdot 1$입니다.
:::

:::counterexample[가상 호프 연환의 두 연결수]
(O1+)(U1+)에서는 [[linking-number-examples|연결수의 예]]에서 본 대로 $\operatorname{lk}_{1,2} = 1$이고 $\operatorname{lk}_{2,1} = 0$입니다. (3)에 의해 이 다이어그램은 어떤 평면 다이어그램과도 동치가 아닙니다. 두 성분 사이의 교차점이 하나, 곧 홀수라는 것만 보면 이 다이어그램이 평면이 아니라는 것까지만 알 수 있습니다. 교차점의 개수는 움직임에서 변하기 때문입니다.
:::

:::counterexample[합은 같은데 짝마다 다른 다이어그램]
(O1+ U3+)(O2+ U1+)(O3+ U2+)에서는 $\operatorname{lk}_{1,2} = \operatorname{lk}_{2,3} = \operatorname{lk}_{3,1} = 1$이고 $\operatorname{lk}_{2,1} = \operatorname{lk}_{3,2} = \operatorname{lk}_{1,3} = 0$입니다. 성분마다 위로 지나는 교차점의 부호의 합과 아래로 지나는 교차점의 부호의 합이 모두 $1$로 같습니다. 그래도 $\operatorname{lk}_{1,2} \ne \operatorname{lk}_{2,1}$이므로 (3)에 의해 평면 다이어그램과 동치가 아닙니다. (1)의 등식은 두 성분마다 따로 확인해야 합니다.
:::

:::example[평면이 아닌데 연결수가 대칭인 다이어그램]
(O1+ O2− U1+ U2−)$\bigcirc$는 R2 하나로 $\bigcirc\bigcirc$가 됩니다. [[planar-diagram|평면 다이어그램]]의 (1)에 의해 평면인지는 교차점 없는 원의 개수에 상관없고, 첫째 성분만의 면은 둘이라 $2 \ne 4$이므로 이 다이어그램은 평면이 아닙니다. 두 연결수는 (3)이 말하는 대로 $0$과 $0$입니다. 연결수가 대칭이라는 것에서 평면이라는 결론을 얻을 수는 없습니다.
:::

## 확인 질문

:::check[늘 위에 있는 성분]
평면 다이어그램 $D$의 성분이 $X$와 $Y$ 둘이고, 둘 사이의 교차점에서 $X$가 언제나 위로 지납니다. $X$와 $Y$ 사이의 교차점의 부호가 모두 $+$일 수 있나요? 교차점이 있기는 하다고 합시다.

**답.** 없습니다. (2)의 (iii)에 의해 $\operatorname{lk}_{X,Y}(D) = 0$이고, 이때 $\operatorname{lk}_{X,Y}(D)$는 두 성분 사이의 교차점의 부호를 모두 더한 것입니다. 모두 $+$이면 그 합은 교차점의 개수이므로 $0$이 아닙니다. 부호가 $+$인 것과 $-$인 것이 같은 개수로 있어야 합니다.
:::

:::check[교차점의 부호만 바꾸면]
호프 연환의 코드에서 교차점 1의 부호만 바꾼 (O1− U2+)(O2+ U1−)은 평면인가요? 평면 다이어그램과 동치일 수 있나요?

**답.** $\operatorname{lk}_{1,2} = -1$이고 $\operatorname{lk}_{2,1} = 1$입니다. (1)에 의해 평면이 아니고, (3)에 의해 평면 다이어그램과 동치도 아닙니다. 위아래를 함께 바꾸었다면 [[mirror-reverse-crossing-change|교차점 바꾸기]]이므로 평면인 채로 남고, 두 연결수는 모두 $0$이 됩니다.
:::
