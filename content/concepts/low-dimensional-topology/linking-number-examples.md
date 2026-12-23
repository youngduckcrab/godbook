---
title: 연결수의 예
title_en: Examples of Linking Numbers
aliases: [호프 연환의 연결수, 가상 호프 연환의 연결수, linking numbers of the Hopf link, linking numbers of the virtual Hopf link]
kind: proposition
field: low-dimensional-topology
msc: ["57K10", "57K12"]
level: undergrad
summary: 호프 연환, 그 거울상, 가상 호프 연환, 교차점 없는 두 원의 연결수를 구하고 어느 둘도 동치가 아님을 보인다. 정수의 순서쌍은 모두 두 성분의 연결수로 나타나며, 성분이 셋인 다이어그램도 연결수로 가를 수 있다.
requires: [set, subset, function, number-of-elements-is-unique, prime-number, well-ordering-principle, symmetric-group, orbits-of-a-permutation, sum-over-a-finite-set, link-diagram, link-diagram-examples, reidemeister-moves, equivalence-of-link-diagrams, mirror-reverse-crossing-change, invariant-of-diagrams, components-and-moves, linking-number]
proof: full
sources:
  - ref: przytycki-3-coloring
    loc: "Example 0.4, p. 2"
    checked: original
    note: "출처는 성분이 둘인 자명한 연환, 오른손 호프 연환, 왼손 호프 연환의 'global linking number' 가 0, 1, −1 이므로 셋을 가를 수 있다고 적는다. (1)의 세 다이어그램이 이것이고, 출처의 수는 이 항목의 두 연결수의 합의 절반이다."
  - ref: goussarov-polyak-viro-virtual-knots
    loc: "1.7, p. 7"
    checked: original
    note: "출처는 성분이 둘인 연환의 두 연결수가 서로 독립이라고 적는다('two independent versions of the linking number'). (2)는 두 수가 다른 가장 작은 경우이고, (3)은 독립이라는 말을 정수의 순서쌍이 모두 나온다는 뜻으로 적은 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
연결수 $\operatorname{lk}_{i,j}$와 성분을 늘어놓는 것은 [[linking-number|두 성분의 연결수]], 코드와 $\bigcirc$는 [[link-diagram|연환 다이어그램]], 호프 연환과 가상 호프 연환의 다이어그램은 [[link-diagram-examples|다이어그램의 예]], $D^-$와 $D^{\times}$는 [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]], $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]], 따라가는 대응은 [[components-and-moves|성분은 움직임으로 옮겨진다]]의 것이다. 코드에서 성분은 적힌 차례대로 늘어놓는다.

1. (호프 연환) $H$를 호프 연환의 다이어그램 (O1+ U2+)(O2+ U1+)이라 하자. $H$의 두 연결수는 모두 $1$이고 $H^-$의 두 연결수는 모두 $-1$이다. $H$, $H^-$, $\bigcirc\bigcirc$ 가운데 어느 둘도 동치가 아니다.
2. (가상 호프 연환) $V$를 가상 호프 연환의 다이어그램 (O1+)(U1+)이라 하자.
   - (i) $\operatorname{lk}_{1,2}(V) = 1$이고 $\operatorname{lk}_{2,1}(V) = 0$이다.
   - (ii) $V$는 $\bigcirc\bigcirc$, $H$, $H^-$, $V^-$ 가운데 어느 것과도 동치가 아니다. $V$는 $\operatorname{lk}_{1,2}(D) = \operatorname{lk}_{2,1}(D)$인 두 성분의 다이어그램 $D$와 동치가 아니다.
   - (iii) $V$에서 $V$로의 따라가는 대응은 항등함수뿐이다.
3. (모든 순서쌍이 나온다) 모든 정수 $a$, $b$에 대하여 성분이 둘이고 $\operatorname{lk}_{1,2}(D) = a$, $\operatorname{lk}_{2,1}(D) = b$인 다이어그램 $D$가 있다. 따라서 어느 둘도 동치가 아닌 두 성분의 다이어그램의 끝없는 열이 있다.
4. (성분이 셋인 경우) $K$를 (O1+ U2+)(O2+ U1+ O3+ U4+)(O4+ U3+)이라 하고 $L$을 (O1+ U2+)(O2+ U1+)$\bigcirc$라 하자. $K$에서는 $\operatorname{lk}_{1,2}$, $\operatorname{lk}_{2,1}$, $\operatorname{lk}_{2,3}$, $\operatorname{lk}_{3,2}$가 $1$이고 $\operatorname{lk}_{1,3}$, $\operatorname{lk}_{3,1}$이 $0$이다. $L$에서는 $\operatorname{lk}_{1,2}$와 $\operatorname{lk}_{2,1}$이 $1$이고 나머지 넷이 $0$이다. $K$, $L$, $\bigcirc\bigcirc\bigcirc$ 가운데 어느 둘도 동치가 아니다.
:::

:::english
Linking numbers $\operatorname{lk}_{i,j}$, codes, $\bigcirc$, the diagrams of the Hopf link and the virtual Hopf link, $D^-$, $D^{\times}$, equivalence $\sim$ and following correspondences are as in the corresponding entries. In a code the components are listed in the order in which they are written.

1. (Hopf link) Let $H$ be the diagram (O1+ U2+)(O2+ U1+) of the Hopf link. Both linking numbers of $H$ are $1$, and both linking numbers of $H^-$ are $-1$. No two of $H$, $H^-$, $\bigcirc\bigcirc$ are equivalent.
2. (Virtual Hopf link) Let $V$ be the diagram (O1+)(U1+) of the virtual Hopf link.
   - (i) $\operatorname{lk}_{1,2}(V) = 1$ and $\operatorname{lk}_{2,1}(V) = 0$.
   - (ii) $V$ is not equivalent to any of $\bigcirc\bigcirc$, $H$, $H^-$, $V^-$. $V$ is not equivalent to any diagram $D$ with two components and $\operatorname{lk}_{1,2}(D) = \operatorname{lk}_{2,1}(D)$.
   - (iii) The only following correspondence from $V$ to $V$ is the identity.
3. (All pairs occur) For all integers $a$, $b$ there is a diagram $D$ with two components, $\operatorname{lk}_{1,2}(D) = a$ and $\operatorname{lk}_{2,1}(D) = b$. Hence there is an infinite sequence of diagrams with two components no two of which are equivalent.
4. (Three components) Let $K$ be (O1+ U2+)(O2+ U1+ O3+ U4+)(O4+ U3+) and let $L$ be (O1+ U2+)(O2+ U1+)$\bigcirc$. In $K$, $\operatorname{lk}_{1,2}$, $\operatorname{lk}_{2,1}$, $\operatorname{lk}_{2,3}$, $\operatorname{lk}_{3,2}$ are $1$ and $\operatorname{lk}_{1,3}$, $\operatorname{lk}_{3,1}$ are $0$. In $L$, $\operatorname{lk}_{1,2}$ and $\operatorname{lk}_{2,1}$ are $1$ and the other four are $0$. No two of $K$, $L$, $\bigcirc\bigcirc\bigcirc$ are equivalent.
:::

## 직관

연결수를 구하는 일은 코드를 한 번 훑는 일입니다. 교차점마다 O가 적힌 괄호와 U가 적힌 괄호를 찾아, 두 괄호가 다르면 그 순서쌍에 부호를 더합니다. 괄호가 같으면 건너뜁니다.

가상 호프 연환 (O1+)(U1+)은 이 계산이 가장 짧은 경우입니다. 첫째 끈은 둘째 끈 위로 한 번 지나는데, 둘째 끈이 첫째 끈 위로 지나는 일은 한 번도 없습니다. 그래서 한쪽에서 재면 $1$, 다른 쪽에서 재면 $0$입니다. 위로 지나는 끈과 밑으로 지나는 끈의 구실이 다르고, 움직임을 아무리 해도 두 구실은 바뀌지 않습니다. (2)의 (iii)이 그 말입니다.

성분이 셋 이상이면 연결수가 여러 개이므로 점과 화살표로 된 그림처럼 볼 수 있습니다. 성분을 점으로, $0$이 아닌 연결수를 화살표로 그립니다. (4)의 $K$에서는 가운데 점이 양쪽 점과 이어지고, $L$에서는 점 하나가 홀로 떨어져 있습니다. 동치인 다이어그램은 점의 이름만 다른 같은 그림을 줍니다.

## 증명

:::idea
연결수는 코드에서 바로 읽는다. 동치가 아니라는 것은 연결수를 늘어놓은 것이 성분의 차례를 어떻게 바꾸어도 맞지 않는다는 것으로 보인다.
:::

:::hint
(3)에서는 첫째 성분이 위로 지나는 교차점 $|a|$개와 둘째 성분이 위로 지나는 교차점 $|b|$개를 만들고 부호를 맞춥니다. $a = b = 0$인 경우에는 그렇게 만들 교차점이 없습니다.
:::

:::proof
**(1)** 코드에서 $1_o$와 $2_u$는 첫째 성분에, $2_o$와 $1_u$는 둘째 성분에 있다. 첫째가 위, 둘째가 아래인 교차점은 1뿐이고 그 반대는 2뿐이다. 두 부호가 모두 $1$이므로 두 연결수는 $1$이다. [[linking-number|두 성분의 연결수]]의 5의 (i)에 의해 $H^-$의 두 연결수는 $-1$이고, 같은 항목의 1에 의해 $\bigcirc\bigcirc$의 두 연결수는 $0$이다. 순서쌍 $(1, 1)$, $(-1, -1)$, $(0, 0)$은 두 자리를 맞바꾸어도 그대로이고 서로 다르므로, 같은 항목의 3의 (ii)에 의해 어느 둘도 동치가 아니다.

**(2)** (i) 교차점은 1뿐이고 $1_o$는 첫째 성분에, $1_u$는 둘째 성분에 있다. 따라서 $\operatorname{lk}_{1,2}(V) = \varepsilon_1 = 1$이고 $\operatorname{lk}_{2,1}(V)$는 빈 합 $0$이다.

(ii) $V$의 순서쌍은 $(1, 0)$이고 맞바꾼 것은 $(0, 1)$이다. $D$의 두 연결수가 같으면 그 순서쌍은 둘 가운데 어느 것도 아니므로 두 성분의 연결수의 3의 (ii)에 의해 $V \sim D$가 아니다. $\bigcirc\bigcirc$, $H$, $H^-$가 그런 $D$이다. $V^-$의 순서쌍은 같은 항목의 5의 (i)에 의해 $(-1, 0)$이므로 역시 둘 가운데 어느 것도 아니다.

(iii) $\theta$가 $V$에서 $V$로의 따라가는 대응이라 하자. $V$의 성분은 $X_1 = \{1_o\}$와 $X_2 = \{1_u\}$뿐이다. $\theta$가 항등함수가 아니면 전단사이므로 둘을 맞바꾸고, 같은 항목의 2의 (ii)에 의해 $\operatorname{lk}_{X_2, X_1}(V) = \operatorname{lk}_{X_1, X_2}(V)$, 곧 $0 = 1$이 되어 모순이다. 항등함수는 [[components-and-moves|성분은 움직임으로 옮겨진다]]의 3에 의해 따라가는 대응이다.

**(3)** $a = b = 0$이면 $\bigcirc\bigcirc$가 그런 다이어그램이다. $a$와 $b$ 가운데 적어도 하나가 $0$이 아니라 하자. $m = |a|$, $n = |b|$로 두면 $m + n \ge 1$이다. 교차점을 $1, \dots, m + n$으로 하고, $c \le m$의 부호는 모두 $a$의 부호로, $c > m$의 부호는 모두 $b$의 부호로 정한다. 첫째 성분의 낱말은 $1_o, \dots, m_o$ 다음에 $(m + 1)_u, \dots, (m + n)_u$를 적은 것이고, 둘째 성분의 낱말은 $1_u, \dots, m_u$ 다음에 $(m + 1)_o, \dots, (m + n)_o$를 적은 것이다. 두 낱말에는 통과가 $m + n \ge 1$개씩 있고 모든 통과가 전체에서 꼭 한 번씩 나오므로, 두 낱말을 저마다 한 바퀴로 읽어 다음 통과를 정하면 성분이 둘이고 $k = 0$인 다이어그램을 얻는다. 첫째가 위, 둘째가 아래인 교차점은 $1, \dots, m$이고 부호의 합은 $a$이다. 둘째가 위, 첫째가 아래인 교차점은 $m + 1, \dots, m + n$이고 부호의 합은 $b$이다.

정수 $j \ge 1$마다 $a = b = j$로 만든 다이어그램을 $D_j$라 하면, $i \ne j$일 때 순서쌍 $(i, i)$와 $(j, j)$는 맞바꾸어도 같아지지 않으므로 $D_i$와 $D_j$는 동치가 아니다.

**(4)** $K$에서 1은 첫째가 위 둘째가 아래, 2는 둘째가 위 첫째가 아래, 3은 둘째가 위 셋째가 아래, 4는 셋째가 위 둘째가 아래이고 부호가 모두 $1$이다. 첫째와 셋째가 만나는 교차점은 없다. $L$의 처음 두 성분은 $H$의 것과 같은 낱말이고 셋째는 원이므로 두 성분의 연결수의 1에서 값을 얻는다.

$0$이 아닌 연결수를 갖는 순서쌍 $(i, j)$의 개수는 $K$에서 $4$, $L$에서 $2$, $\bigcirc\bigcirc\bigcirc$에서 $0$이다. 두 다이어그램이 동치이면 두 성분의 연결수의 3의 (i)에 의해 이 개수가 같아야 하므로 어느 둘도 동치가 아니다.
:::

## 예시와 반례

:::example[두 번 감긴 두 끈]
(O1+ U2+ O3+ U4+)(U1+ O2+ U3+ O4+)에서 첫째 성분은 1과 3을, 둘째 성분은 2와 4를 위로 지납니다. 두 연결수는 모두 $2$입니다. (3)의 증명이 $a = b = 2$에서 만드는 다이어그램 (O1+ O2+ U3+ U4+)(U1+ U2+ O3+ O4+)도 두 연결수가 $2$입니다. 연결수가 같다는 것만으로는 이 둘이 동치인지 알 수 없습니다.
:::

:::example[가상 호프 연환의 교차점을 바꾸면]
$V^{\times}$는 (U1−)(O1−)입니다. 이제 둘째 성분이 위로 지나고 부호가 −이므로 $\operatorname{lk}_{1,2} = 0$, $\operatorname{lk}_{2,1} = -1$입니다. 차 $\operatorname{lk}_{1,2} - \operatorname{lk}_{2,1}$은 $V$에서 $1 - 0 = 1$이고 $V^{\times}$에서 $0 - (-1) = 1$로 같습니다.

그래서 교차점을 바꾸는 것까지 허락해도 $V$에서 $\bigcirc\bigcirc$로 갈 수 없습니다. 이 차는 움직임에서도 교차점 바꾸기에서도 바뀌지 않는데, $\bigcirc\bigcirc$에서는 $0$입니다.
:::

:::counterexample[교차점이 있어도 연결수가 0일 수 있다]
(O1+ U2−)(U1+ O3+ O2− O4−)(U3+ U4−)를 봅시다. 첫째와 둘째 사이에서는 $\operatorname{lk}_{1,2} = 1$이고 $\operatorname{lk}_{2,1} = -1$입니다. 둘째와 셋째 사이에서는 둘째가 3과 4를 모두 위로 지나므로 $\operatorname{lk}_{2,3} = 1 - 1 = 0$, $\operatorname{lk}_{3,2} = 0$입니다. 두 성분이 만나는 교차점이 있다는 것에서 연결수가 $0$이 아니라고 결론지을 수는 없습니다.
:::

## 확인 질문

:::check[연결수를 구하고 가르기]
(O1+ O2+)(U1+ U2+)는 호프 연환의 다이어그램 $H$와 동치인가요?

**답.** 동치가 아닙니다. $\operatorname{lk}_{1,2} = 2$, $\operatorname{lk}_{2,1} = 0$이므로 순서쌍은 $(2, 0)$이고, $H$의 것은 $(1, 1)$입니다. 두 연결수의 합은 둘 다 $2$이므로 합만 보면 가를 수 없고, 순서쌍을 보아야 합니다.
:::

:::check[세 성분이 모두 서로 걸린 다이어그램]
성분이 셋이고 여섯 연결수가 모두 $1$인 다이어그램을 하나 적어 보세요.

**답.** 두 성분마다 호프 연환처럼 교차점을 둘씩 두면 됩니다. 예를 들어 (O1+ U2+ O3+ U4+)(O2+ U1+ O5+ U6+)(O4+ U3+ O6+ U5+)입니다. 1과 2는 첫째와 둘째, 3과 4는 첫째와 셋째, 5와 6은 둘째와 셋째가 만나는 교차점입니다. $0$이 아닌 연결수를 갖는 순서쌍이 여섯이므로 이 다이어그램은 (4)의 $K$, $L$, $\bigcirc\bigcirc\bigcirc$ 어느 것과도 동치가 아닙니다.
:::
