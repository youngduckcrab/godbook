---
title: 존스 다항식의 스켕 관계
title_en: The Skein Relation for the Jones Polynomial
aliases: [스켕 관계, 실타래 관계, 교차점 바꾸기 식, skein relation, switching formula]
kind: theorem
field: low-dimensional-topology
msc: ["57K14"]
level: undergrad
summary: 교차점 하나만 다른 세 다이어그램, 곧 부호가 양인 것과 음인 것과 방향대로 푼 것의 존스 다항식 사이에는 일차 관계식이 하나 있다. 상태를 다 더하지 않고 더 간단한 다이어그램의 값에서 존스 다항식을 계산할 때 쓴다.
requires: [set, function, symmetric-group, cycle-permutation, first-return-permutation, finite-products-in-a-commutative-ring, laurent-polynomial-ring, link-diagram, link-diagram-examples, deleting-passes, reidemeister-moves, equivalence-of-link-diagrams, mirror-reverse-crossing-change, writhe, linking-number, unoriented-diagram-and-smoothing, kauffman-bracket, jones-polynomial]
proof: full
sources:
  - ref: przytycki-graphs-and-links
    loc: "V장 3절, Theorem V.3.6 과 그 증명, pp. 44–45"
    checked: original
    note: "출처는 두 교차점의 괄호 식을 빼서 괄호의 관계식을 얻고 꼬임수를 넣어 (3)의 식과 t 로 적은 식을 얻는다. 증명의 길은 이것과 같다. 관계식이 존스 다항식을 하나로 정한다는 것은 출처가 쉬운 연습이라고만 적고, 이 항목은 그것을 말하지 않는다."
  - ref: kauffman-knot-diagrammatics
    loc: "9절, p. 86 (switching formula)"
    checked: original
    note: "출처의 교차점 바꾸기 식이 (2)이다. 출처는 이 식으로 세잎매듭의 괄호를 계산하고, 예시 '호프 연환과 세잎매듭을 차례로'는 (4)의 식으로 존스 다항식을 계산한다."
  - ref: przytycki-trieste-look
    loc: "1.6절, Definition 1.14 (J), p. 17"
    checked: original
    note: "출처는 t 로 적은 관계식과 자명한 매듭에서의 값 1 로 존스 다항식을 정한다. 이 항목은 관계식이 성립한다는 것만 말한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다이어그램, 교차점의 부호, 통과 $c_o$, $c_u$는 [[link-diagram|연환 다이어그램]], 교차점 $c$를 바꾼 다이어그램 $D^{\times \{c\}}$는 [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]], $c$를 방향대로 푼 다이어그램 $D^{\parallel c}$는 [[unoriented-diagram-and-smoothing|방향을 잊은 다이어그램과 풀기]], 꼬임수 $\operatorname{wr}$는 [[writhe|꼬임수]], 괄호 $\langle D \rangle_{\mathrm K}$와 $\mathsf{Jo}_D$는 [[kauffman-bracket|카우프만 괄호]]와 [[jones-polynomial|존스 다항식]]의 것이다.

**스켕 세 다이어그램.** $D_+$가 다이어그램이고 $c$가 부호가 $1$인 그 교차점이라 하자.
$$
D_- = D_+^{\times \{c\}}, \qquad D_0 = D_+^{\parallel c}
$$
로 두고 $(D_+, D_-, D_0)$을 $c$에서의 **스켕 세 다이어그램**(skein triple)이라 한다. $D_-$에서 $c$의 부호는 $-1$이고, 나머지 교차점은 세 다이어그램에서 부호가 같다. $D_0$에는 $c$가 없다.

다음이 성립한다.

1. (어느 쪽에서 풀어도 같다) $D$가 다이어그램이고 $c$가 그 교차점이면 $(D^{\times \{c\}})^{\parallel c} = D^{\parallel c}$이다. 따라서 $c$의 부호가 $-1$인 다이어그램 $D$에서 시작하면 $(D^{\times \{c\}}, D, D^{\parallel c})$가 $c$에서의 스켕 세 다이어그램이다.
2. (괄호의 관계식)
   $$
   \begin{aligned}
   &A\, \langle D_+ \rangle_{\mathrm K} - A^{-1}\, \langle D_- \rangle_{\mathrm K} \\
   &\quad = (A^2 - A^{-2})\, \langle D_0 \rangle_{\mathrm K}
   \end{aligned}
   $$
   이다.
3. (스켕 관계)
   $$
   \begin{aligned}
   &A^4\, \mathsf{Jo}_{D_+} - A^{-4}\, \mathsf{Jo}_{D_-} \\
   &\quad + (A^2 - A^{-2})\, \mathsf{Jo}_{D_0} = 0
   \end{aligned}
   $$
   이다. 존스 다항식의 2의 규칙으로 $t$로 적으면 $t^{-1}V_{D_+} - tV_{D_-} = (t^{1/2} - t^{-1/2})V_{D_0}$이다.
4. (하나를 나머지로 적기) (3)은 다음 둘과 각각 같은 식이다.
   $$
   \begin{aligned}
   \mathsf{Jo}_{D_+} &= A^{-8}\, \mathsf{Jo}_{D_-} \\
   &\quad - (A^{-2} - A^{-6})\, \mathsf{Jo}_{D_0}, \\
   \mathsf{Jo}_{D_-} &= A^{8}\, \mathsf{Jo}_{D_+} \\
   &\quad + (A^{6} - A^{2})\, \mathsf{Jo}_{D_0}
   \end{aligned}
   $$
:::

:::english
Let $D_+$ be a diagram and $c$ a crossing of $D_+$ with sign $1$. Put $D_- = D_+^{\times \{c\}}$ (the crossing $c$ is changed) and $D_0 = D_+^{\parallel c}$ (the crossing $c$ is smoothed along the orientation). We call $(D_+, D_-, D_0)$ the *skein triple* at $c$.

1. (Smoothing from either side) For any diagram $D$ and any crossing $c$ we have $(D^{\times \{c\}})^{\parallel c} = D^{\parallel c}$. So if $c$ has sign $-1$ in $D$, then $(D^{\times \{c\}}, D, D^{\parallel c})$ is the skein triple at $c$.
2. (Relation for the bracket) $A \langle D_+ \rangle_{\mathrm K} - A^{-1} \langle D_- \rangle_{\mathrm K} = (A^2 - A^{-2}) \langle D_0 \rangle_{\mathrm K}$.
3. (Skein relation) $A^4 \mathsf{Jo}_{D_+} - A^{-4} \mathsf{Jo}_{D_-} + (A^2 - A^{-2}) \mathsf{Jo}_{D_0} = 0$. Written in $t$, this is $t^{-1}V_{D_+} - tV_{D_-} = (t^{1/2} - t^{-1/2})V_{D_0}$.
4. (Solving for one term) The relation (3) is equivalent to each of $\mathsf{Jo}_{D_+} = A^{-8} \mathsf{Jo}_{D_-} - (A^{-2} - A^{-6}) \mathsf{Jo}_{D_0}$ and $\mathsf{Jo}_{D_-} = A^{8} \mathsf{Jo}_{D_+} + (A^{6} - A^{2}) \mathsf{Jo}_{D_0}$.
:::

## 직관

환율을 생각해 봅시다. 세 나라의 돈 사이에 관계식이 하나 있으면, 두 나라 돈으로 적은 값에서 나머지 하나를 계산할 수 있습니다. 스켕 관계는 교차점 하나만 다른 세 다이어그램의 존스 다항식 사이의 환율표입니다. 셋 가운데 둘이 이미 아는 다이어그램과 동치이면 나머지 하나의 값이 바로 나옵니다.

관계식이 생기는 까닭은 풀기가 두 가지뿐이라는 데 있습니다. $D_+$의 괄호는 두 풀기의 괄호 $X$, $Y$로 $AX + A^{-1}Y$이고, $D_-$의 괄호는 같은 $X$, $Y$로 $A^{-1}X + AY$입니다. 두 식에서 $Y$를 지우면 $X$만 남습니다. $X$는 방향대로 푼 것이라 다시 다이어그램이지만, $Y$는 방향과 맞지 않으므로 지우는 쪽이 편합니다.

이 식으로 언제나 끝까지 계산할 수 있는 것은 아닙니다. 어느 교차점을 고르면 두 다이어그램이 더 간단해지는지는 다이어그램마다 찾아야 합니다. 평면에 그릴 수 없는 자료까지 넣은 이 강의의 정의에서는 교차점을 아무리 바꾸어도 교차점 없는 원들과 동치가 되지 않는 다이어그램도 있습니다. 아래의 가상 호프 연환이 그렇습니다. 그래서 여기서는 관계식이 성립한다는 것만 말하고, 관계식이 존스 다항식을 정한다고는 말하지 않습니다.

## 증명

:::idea
$D_+$와 $D_-$를 각각 $c$에서 풀면 같은 두 괄호가 $A$와 $A^{-1}$의 자리만 바꾸어 나온다. 방향과 맞지 않는 풀기의 괄호를 지우고 꼬임수를 넣는다.
:::

:::hint
$\operatorname{wr}(D_+) = \operatorname{wr}(D_0) + 1$, $\operatorname{wr}(D_-) = \operatorname{wr}(D_0) - 1$입니다.
:::

:::proof
**(1)** $D = (C, \varepsilon, \nu, k)$, $\tau = (c_o\ c_u)$라 하자. $D^{\times\{c\}}$의 다음 통과는 $\tau\nu\tau$이므로 $(D^{\times\{c\}})^{\parallel c}$는 $(C, \varepsilon^{\{c\}}, \tau\nu\tau\tau, k) = (C, \varepsilon^{\{c\}}, \tau\nu, k)$에서 $c$를 지운 것이고, $D^{\parallel c}$는 $(C, \varepsilon, \nu\tau, k)$에서 $c$를 지운 것이다. $c$ 밖의 부호는 같다. $\tau\nu = \tau(\nu\tau)\tau$이다. $\tau$는 $c_o$, $c_u$만 움직이므로, $c_o$, $c_u$가 아닌 통과에서 출발하여 $\tau\nu$를 거듭 적용한 열은 $\nu\tau$를 거듭 적용한 열에서 $c_o$와 $c_u$의 이름만 맞바꾼 것이다. 곧 $x \notin \{c_o, c_u\}$이면 $(\tau\nu)^i(x) = \tau((\nu\tau)^i(x))$이다. 그래서 처음으로 $c_o$, $c_u$가 아닌 통과가 나오는 $i$가 같고, 그 통과를 $\tau$는 움직이지 않으므로 나오는 통과도 같다. $\tau$는 $\nu\tau$의 궤도를 $\tau\nu$의 궤도로 옮기고 $\{c_o, c_u\}$를 그대로 두므로, $\{c_o, c_u\}$에 들어 있는 궤도의 개수도 같다. [[deleting-passes|교차점 지우기와 덩어리 낱말]]의 정의에 의해 두 다이어그램은 같다. 둘째 문장은 $(D^{\times\{c\}})^{\times\{c\}} = D$에서 나온다.

**(2)** $D_+$의 $c$를 B-풀기 한 $Y = (D_+^{\flat})_c^{-1}$과 $D_-$의 $c$를 A-풀기 한 $Y' = (D_-^{\flat})_c^{1}$의 괄호가 같음을 보이자. 교차점의 집합은 둘 다 $C - \{c\}$이다. 그 위의 상태 $r$을 $c$에서 $v$로 넓힌 것을 $r_v$로 쓰면, [[unoriented-diagram-and-smoothing|방향을 잊은 다이어그램과 풀기]]의 2와 6의 (iii)에 의해
$$
\begin{aligned}
|rY| &= |r_{-1}D_+| = |r_{1}D_-| \\
&= |rY'|
\end{aligned}
$$
이다. 상태마다 지수와 원의 개수가 같으므로 $\langle Y \rangle_{\mathrm K} = \langle Y' \rangle_{\mathrm K}$이다. 이 값을 $y$라 하고 $x = \langle D_0 \rangle_{\mathrm K}$로 두자. (1)에 의해 $D_-^{\parallel c} = D_0$이므로 [[kauffman-bracket|카우프만 괄호]]의 2의 둘째 식은
$$
\begin{aligned}
\langle D_+ \rangle_{\mathrm K} &= Ax + A^{-1}y, \\
\langle D_- \rangle_{\mathrm K} &= A^{-1}x + Ay
\end{aligned}
$$
이다. 첫 식의 $A$배에서 둘째 식의 $A^{-1}$배를 빼면 $y$가 지워지고 $(A^2 - A^{-2})x$가 남는다.

**(3)** $w = \operatorname{wr}(D_0)$으로 두자. [[writhe|꼬임수]]의 정의에 의해 세 다이어그램의 꼬임수는 $c$의 부호에서만 다르므로 $\operatorname{wr}(D_+) = w + 1$, $\operatorname{wr}(D_-) = w - 1$이다. 따라서
$$
\begin{aligned}
\langle D_+ \rangle_{\mathrm K} &= (-A^3)^{w + 1} \mathsf{Jo}_{D_+}, \\
\langle D_- \rangle_{\mathrm K} &= (-A^3)^{w - 1} \mathsf{Jo}_{D_-}, \\
\langle D_0 \rangle_{\mathrm K} &= (-A^3)^{w} \mathsf{Jo}_{D_0}
\end{aligned}
$$
이다. (2)에 넣고 가역원 $(-A^3)^w$를 지우면 $A \cdot (-A^3) = -A^4$, $A^{-1} (-A^3)^{-1} = -A^{-4}$이므로
$$
\begin{aligned}
&-A^4\, \mathsf{Jo}_{D_+} + A^{-4}\, \mathsf{Jo}_{D_-} \\
&\quad = (A^2 - A^{-2})\, \mathsf{Jo}_{D_0}
\end{aligned}
$$
이다. 이항하면 (3)이다. $A^4$, $A^{-4}$, $A^{2}$, $A^{-2}$는 $t^{-1}$, $t$, $t^{-1/2}$, $t^{1/2}$로 적으므로 $t$로 적은 식이 나온다.

**(4)** (3)에 가역원 $A^{-4}$를 곱하고 이항하면 첫 식이, $A^{4}$를 곱하고 이항하면 둘째 식이 나온다. 가역원을 곱한 것이므로 거꾸로도 간다.
:::

## 예시와 반례

:::example[호프 연환과 세잎매듭을 차례로]
호프 연환 (O1+ U2+)(O2+ U1+)에서 $2$를 바꾸면 (O1+ O2−)(U2− U1+)이 되고 R2로 $\bigcirc\bigcirc$가 됩니다. $2$를 방향대로 풀면 O1+ U1+이고 R1로 $\bigcirc$가 됩니다. (4)에 의해 존스 다항식은
$$
\begin{aligned}
&A^{-8}(-A^2 - A^{-2}) - (A^{-2} - A^{-6}) \\
&\quad = -A^{-2} - A^{-10}
\end{aligned}
$$
입니다. [[link-diagram-examples|오른손 세잎매듭]] O1+ U2+ O3+ U1+ O2+ U3+에서 $3$을 바꾸면 O1+ U2+ U3− U1+ O2+ O3−이고, 부호가 다른 $2$와 $3$이 위끼리 아래끼리 이웃하므로 R2로 지우면 O1+ U1+이 남아 값은 $1$입니다. $3$을 방향대로 풀면 호프 연환과 동형인 다이어그램이 됩니다. 그러므로
$$
\begin{aligned}
&A^{-8} - (A^{-2} - A^{-6})(-A^{-2} - A^{-10}) \\
&\quad = A^{-4} + A^{-12} - A^{-16}
\end{aligned}
$$
이고, 여덟 상태를 더해서 얻은 값과 같습니다.
:::

:::counterexample[교차점을 바꾸어 원들로 만들 수 없는 다이어그램]
가상 호프 연환 (O1+)(U1+)의 교차점을 바꾸면 (U1−)(O1−)입니다. 두 다이어그램 모두 한 연결수는 $0$이고 다른 연결수는 $0$이 아니므로 [[linking-number|두 성분의 연결수]]의 3의 (iii)에 의해 $\bigcirc\bigcirc$와 동치가 아닙니다. $1$을 방향대로 풀면 $\bigcirc$입니다. 이때 (3)은 $D_+$와 $D_-$의 존스 다항식 사이의 관계 하나를 줄 뿐이고, 둘 가운데 하나는 상태를 더해서 계산해야 합니다. $D_+$의 두 상태는 원이 하나씩이므로 괄호는 $A + A^{-1}$이고 $\mathsf{Jo}_{D_+} = -A^{-2} - A^{-4}$입니다. (4)로 $\mathsf{Jo}_{D_-} = -A^{6} - A^{4} + A^{6} - A^{2} = -A^4 - A^2$를 얻습니다.
:::

:::counterexample[방향과 맞지 않게 푼 다이어그램을 넣기]
관계식의 $D_0$은 방향대로 푼 것이어야 합니다. O1+ U1+에서 $c = 1$이면 $D_+$와 $D_-$는 둘 다 자명한 매듭이고 존스 다항식은 $1$입니다. (3)은 $(A^2 - A^{-2})\,\mathsf{Jo}_{D_0} = -(A^4 - A^{-4})$이 되고, 방향대로 풀어 얻는 $\bigcirc\bigcirc$의 값 $-A^2 - A^{-2}$는 이 식을 만족합니다. 다른 풀기를 하면 원이 $1$개만 남아 값이 $1$이고, 이것을 $D_0$ 자리에 넣으면 $A^4 - A^{-4} + A^2 - A^{-2} \ne 0$이어서 식이 깨집니다.
:::

## 확인 질문

:::check[부호가 음인 교차점에서 쓰기]
부호가 $-1$인 교차점 $c$를 갖는 다이어그램 $D$에서 $c$를 바꾼 것이 자명한 매듭 다이어그램이고 $c$를 방향대로 푼 것의 존스 다항식이 $-A^{-2} - A^{-10}$입니다. $\mathsf{Jo}_D$는 무엇인가요?

**답.** $D$가 $D_-$이므로 (4)의 둘째 식에서 $A^8 + (A^6 - A^2)(-A^{-2} - A^{-10})$입니다. 전개하면 $A^8 - A^4 - A^{-4} + 1 + A^{-8}$입니다.
:::

:::check[계수의 합]
(3)에 $A = 1$을 넣으면 무엇을 알 수 있나요?

**답.** $\mathsf{Jo}_{D_+}$와 $\mathsf{Jo}_{D_-}$에서 $A$에 $1$을 대입한 값이 같다는 것입니다. 곧 계수의 합은 교차점을 바꾸어도 변하지 않습니다. $D_0$의 계수의 합에 관해서는 $0 = 0$이 되어 아무것도 알 수 없습니다.
:::
