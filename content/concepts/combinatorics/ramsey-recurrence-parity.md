---
title: 램지 수의 점화식과 짝홀
title_en: A Parity Improvement of the Ramsey Recurrence
aliases: [램지 점화식의 짝수 경우, 점화식의 1 줄이기, parity improvement of the Ramsey recurrence]
kind: theorem
field: combinatorics
msc: ["05D10", "05C55", "05C07"]
level: undergrad
summary: "R(s − 1, t) 와 R(s, t − 1) 이 둘 다 짝수이면 R(s, t) 는 그 합보다 작다. 합에서 1 을 뺀 개수의 꼭짓점을 갖는 반례가 있다면 모든 꼭짓점의 차수가 같은 홀수여야 하는데, 꼭짓점의 개수도 홀수여서 악수 보조정리에 어긋난다. 이 정리로 R(3, 4) ≤ 9 를 얻는다."
requires: [even-and-odd, prime-number, well-ordering-principle, pigeonhole-examples, graph, degree-and-handshake-lemma, graph-homogeneous-set, ramsey-number]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "Exercises 1.6 의 9번, 10번, p.35"
    checked: original
    note: "9번은 8 < R(3, 4) ≤ 10 을, 10번은 R(3, 4) = 9 를 보이라고 한다. 9번의 상한은 '두 색의 램지 수'의 점화식에서 나오는 4 + 6 이고, 10 을 9 로 줄이는 것이 예시 'R(3, 4) 의 상한 9'이다. 출처에는 풀이가 없다. 두 램지 수가 짝수인 일반적인 꼴은 이 항목이 그 셈을 넓혀 적은 것이다."
  - ref: conlon-fox-sudakov-graph-ramsey-theory
    loc: "2.1 Complete graphs, p.3–4"
    checked: original
    note: "출처는 빨간 K_s 도 파란 K_t 도 없는 색칠에서 모든 꼭짓점의 빨간 차수가 r(s − 1, t) − 1 이하, 파란 차수가 r(s, t − 1) − 1 이하라는 것을 점화식의 증명의 핵심으로 적는다. 이 항목의 증명은 이 두 어림이 모두 등호가 되는 경우에서 시작한다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.3 A first fact: The Ramsey number R(3, 3) = 6, Proposition 2.3.5 뒤의 표, p.18; Proposition 2.4.3, p.20"
    checked: original
    note: "p.18 의 표에 R(3, 4) = 9, R(3, 5) = 14, R(4, 4) = 18, R(4, 5) = 25 가 있고, 컴퓨터의 도움으로 찾은 값들이라고 적는다. 확인 질문의 R(4, 5) ≤ 31 은 이 값보다 큰 상한이다. Proposition 2.4.3 은 이 증명이 쓰는 악수 보조정리이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
램지 수 $\operatorname{R}(s, t)$는 [[ramsey-number|두 색의 램지 수]]의 것이고, 짝수와 홀수는 [[even-and-odd]]의 것이다. $s$와 $t$가 $2$ 이상인 정수라 하자.

$\operatorname{R}(s - 1, t)$와 $\operatorname{R}(s, t - 1)$이 둘 다 짝수이면
$$
\begin{aligned}
\operatorname{R}(s, t) \le{} & \operatorname{R}(s - 1, t) \\
& {} + \operatorname{R}(s, t - 1) - 1
\end{aligned}
$$
이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L2)를, 정수끼리의 합과 차가 정수라는 것과 둘 다 짝수이고 홀수인 정수는 없다는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
The Ramsey number $\operatorname{R}(s, t)$ is as in the entry on Ramsey numbers for two colors, and even and odd integers are as in the entry on even and odd numbers. Let $s$ and $t$ be integers $\ge 2$.

If $\operatorname{R}(s - 1, t)$ and $\operatorname{R}(s, t - 1)$ are both even, then
$$
\begin{aligned}
\operatorname{R}(s, t) \le{} & \operatorname{R}(s - 1, t) \\
& {} + \operatorname{R}(s, t - 1) - 1.
\end{aligned}
$$

In the proof we use, for the arithmetic and the order of integers, (Z1) of the entry on prime numbers and the arithmetic rules, (Z5)–(Z7) and (L2) of the statement of the well-ordering principle, and we use from the entry on even and odd numbers the accepted facts that sums and differences of integers are integers and that no integer is both even and odd.
:::

## 직관

$a = \operatorname{R}(s - 1, t)$, $b = \operatorname{R}(s, t - 1)$이라 합시다. 서로 인접한 $s$개도 서로 인접하지 않은 $t$개도 없는 그래프에서 한 꼭짓점은 이웃을 많아야 $a - 1$개, 이웃이 아닌 다른 꼭짓점을 많아야 $b - 1$개 갖습니다. 그러니 꼭짓점은 많아야 $1 + (a - 1) + (b - 1) = a + b - 1$개입니다. 이것이 점화식입니다.

꼭짓점이 꼭 $a + b - 1$개라면 두 어림에 여유가 하나도 없습니다. 모든 꼭짓점의 차수가 정확히 $a - 1$이어야 합니다. 그런데 $a$와 $b$가 짝수이면 꼭짓점의 개수도 차수도 홀수입니다. 홀수 명이 저마다 홀수 번 악수를 할 수는 없으므로 그런 그래프는 없습니다. 악수 보조정리가 마지막 한 자리를 깎아 줍니다.

$a$나 $b$가 홀수이면 이 논법은 아무것도 말해 주지 않습니다. $a$가 홀수이면 차수 $a - 1$이 짝수여서, $a$가 짝수이고 $b$가 홀수이면 꼭짓점의 개수 $a + b - 1$이 짝수여서 악수 보조정리와 어긋나는 것이 없습니다.

## 증명

:::idea
꼭짓점이 $\operatorname{R}(s - 1, t) + \operatorname{R}(s, t - 1) - 1$개인 반례가 있다고 가정하고, 차수의 두 어림이 모두 등호가 되어야 함을 보인다. 그러면 꼭짓점의 개수와 모든 차수가 홀수가 되어 악수 보조정리에 어긋난다.
:::

:::hint
두 정수 $x \le a - 1$, $y \le b - 1$의 합이 $(a - 1) + (b - 1)$이면 $x = a - 1$이고 $y = b - 1$입니다.
:::

:::proof
$a = \operatorname{R}(s - 1, t)$, $b = \operatorname{R}(s, t - 1)$, $n = a + b - 1$이라 하자. $a \ge 1$이고 $b \ge 1$이므로 $n$은 자연수이다. $n$이 $(s, t)$ 성질을 갖는다는 것을 보이면 [[ramsey-number|두 색의 램지 수]]의 (2)에 의해 $\operatorname{R}(s, t) \le n$이다.

그렇지 않다고 가정하자. 그러면 꼭짓점이 $n$개이고 $\omega(G) < s$, $\alpha(G) < t$인 그래프 $G = (V, E)$가 있다. $v \in V$라 하자. 두 색의 램지 수의 (4)의 (i)에 의해
$$
\begin{gathered}
\deg_G(v) \le a - 1, \\
n - 1 - \deg_G(v) \le b - 1
\end{gathered}
$$
이다. $n - 1 = (a - 1) + (b - 1)$이므로 둘째 부등식은 $a - 1 \le \deg_G(v)$와 같다. (L2)에 의해 $\deg_G(v) = a - 1$이다. $v$는 임의의 꼭짓점이므로 $G$의 모든 꼭짓점의 차수가 $a - 1$이다.

$a$와 $b$가 짝수이므로 $a = 2a'$, $b = 2b'$인 정수 $a'$, $b'$이 있다. $a - 1 = 2(a' - 1) + 1$이고 $n = 2(a' + b' - 1) + 1$이므로 $a - 1$과 $n$은 둘 다 홀수이다. $a - 1 \ge 0$이므로 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (4)에 의해 꼭짓점이 $n$개이고 모든 꼭짓점의 차수가 $a - 1$인 그래프는 없다. 이것은 $G$가 있다는 것에 어긋난다.
:::

## 예시와 반례

:::example[R(3, 4) 의 상한 9]
$s = 3$, $t = 4$라 합시다. [[ramsey-number|두 색의 램지 수]]의 (3)의 (ii)에 의해 $\operatorname{R}(2, 4) = 4$이고, $\operatorname{R}(3, 3) = 6$입니다. 그 항목의 (4)의 (ii)에서 $\operatorname{R}(3, 3) \le 3 + 3$이 나오고, [[pigeonhole-examples|비둘기집 원리의 예]]의 (4)의 색칠과 그 항목의 (5)에서 $\operatorname{R}(3, 3) > 5$가 나옵니다. 둘 다 짝수이므로 $\operatorname{R}(3, 4) \le 4 + 6 - 1 = 9$입니다. 점화식만 쓰면 $10$까지입니다.

꼭짓점이 $9$개인 반례가 있었다면 모든 꼭짓점의 차수가 $4 - 1 = 3$이어야 합니다. 그러면 차수의 합이 $27$인데, 이 수는 변의 개수의 $2$배일 수 없습니다.
:::

:::counterexample[한쪽이 홀수인 경우]
가정을 빼면 결론이 거짓일 수 있습니다. $s = 2$, $t = 2$이면 $\operatorname{R}(1, 2) = \operatorname{R}(2, 1) = 1$은 둘 다 홀수이고, $\operatorname{R}(2, 2) = 2$는 합 $1 + 1 = 2$와 같습니다. $s = 2$, $t = 3$이면 $\operatorname{R}(1, 3) = 1$은 홀수, $\operatorname{R}(2, 2) = 2$는 짝수이고, $\operatorname{R}(2, 3) = 3$은 합 $1 + 2 = 3$과 같습니다. 두 경우 모두 합보다 작지 않습니다.
:::

## 확인 질문

:::check[R(3, 3) 의 상한 6 을 이 정리로 5 로 줄일 수 있는가?]
없습니다. $\operatorname{R}(2, 3) = \operatorname{R}(3, 2) = 3$은 홀수이므로 가정이 성립하지 않습니다. 실제로 [[pigeonhole-examples|비둘기집 원리의 예]]의 (4)의 색칠 때문에 $\operatorname{R}(3, 3)$은 $5$ 이하일 수 없습니다.
:::

:::check[R(3, 5) = 14 와 R(4, 4) = 18 을 안다고 하면 R(4, 5) 에 대하여 무엇을 알 수 있는가?]
$s = 4$, $t = 5$이면 $\operatorname{R}(3, 5) = 14$와 $\operatorname{R}(4, 4) = 18$이 둘 다 짝수이므로 $\operatorname{R}(4, 5) \le 14 + 18 - 1 = 31$입니다. 이것은 상한이고, 참값이 $31$이라는 말은 아닙니다.
:::
