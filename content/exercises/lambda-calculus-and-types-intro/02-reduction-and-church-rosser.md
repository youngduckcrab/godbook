---
written_by: Claude
status: reviewed
sources:
  - ref: selinger-lambda-calculus
    loc: "연습문제 19, p.37 — 문제 '레덱스 n 개를 나란히 둔 항'과 같은 발상(한 항에서 베타 축약으로 갈 수 있는 항을 모두 구한다)"
added: 2026-12-30
---

:::exercise[한꺼번에 줄이기를 두 번]
$\mathsf{I} = \lambda v_0$이고
$$
M = \bigl(\lambda(v_0(v_0v_1))\bigr)\bigl(\lambda(\mathsf{I}(v_0v_2))\bigr)
$$
라 하자.

1. $M$에서 나가는 베타 축약의 한 걸음을 모두 구하라.
2. $M^*$와 $M^{**} = (M^*)^*$를 구하라. $M$의 베타 정규형은 무엇인가?
3. $M \to_\beta^2 M^*$이고 $M \to_\beta^3 M^*$임을 보여라.
:::

:::solution
$B = \lambda(\mathsf{I}(v_0v_2))$, $B' = \lambda(v_0v_2)$로 둔다. $M = \bigl(\lambda(v_0(v_0v_1))\bigr)B$이다.

**1.** [[beta-reduction|베타 축약]]의 (1)로 읽는다. $v_0(v_0v_1)$은 머리가 변수이고 인수 $v_0v_1$의 인수도 변수이므로 그 (3)에 의해 나가는 걸음이 없고, 왼쪽 성분에서 나가는 걸음도 없다. $B$에서 나가는 걸음은 $\mathsf{I}(v_0v_2)$에서 나가는 걸음이고, $\mathsf{I}$와 $v_0v_2$에서는 나가는 걸음이 없으므로 $\mathsf{I}(v_0v_2) \to_\beta v_0v_2$ 하나이다. 바깥의 레덱스는 $v_0[B] = B$, $v_1[B] = v_0$에 의해 $B(Bv_0)$으로 간다. 따라서
$$
\bigl(\lambda(v_0(v_0v_1))\bigr)B', \qquad B(Bv_0)
$$
의 둘이다.

**2.** [[complete-development|한꺼번에 줄이기]]의 등식을 쓴다. $(v_0(v_0v_1))^* = v_0(v_0v_1)$이고
$$
B^* = \lambda\bigl(v_0[(v_0v_2)^*]\bigr) = \lambda(v_0v_2) = B'
$$
이므로
$$M^* = (v_0(v_0v_1))[B'] = B'(B'v_0)$$
이다. $(B'v_0)^* = (v_0v_2)[v_0] = v_0v_1$이므로
$$
\begin{aligned}
M^{**} &= (v_0v_2)[v_0v_1] \\
&= (v_0v_1)v_1 = v_0v_1v_1
\end{aligned}
$$
이다. 이것은 머리와 인수가 모두 변수이므로 [[beta-normal-form|베타 정규형]]의 (2)에 의해 베타 정규형이다. 한꺼번에 줄이기의 (3)에 의해 $M \twoheadrightarrow_\beta M^* \twoheadrightarrow_\beta M^{**}$이므로 $M$의 베타 정규형은 $v_0v_1v_1$이다.

**3.** 안쪽을 먼저 줄이면
$$
\begin{aligned}
M &\to_\beta \bigl(\lambda(v_0(v_0v_1))\bigr)B' \\
&\to_\beta B'(B'v_0)
\end{aligned}
$$
으로 두 걸음이다. 바깥을 먼저 줄이면 $B$가 둘로 복사되므로
$$
\begin{aligned}
M &\to_\beta B(Bv_0) \to_\beta B'(Bv_0) \\
&\to_\beta B'(B'v_0)
\end{aligned}
$$
으로 세 걸음이다.
:::

:::exercise[레덱스 n 개를 나란히 둔 항]
$n \ge 0$에 대하여 $M_n = v_0\underbrace{(\mathsf{I}v_0) \cdots (\mathsf{I}v_0)}_{n}$이라 하자.

1. $M_n \twoheadrightarrow_\beta P$인 항 $P$는 정확히 $2^n$개임을 보여라.
2. $M_n$에서 그 베타 정규형으로 가는 $\to_\beta$의 열은 정확히 $n!$개이고 길이가 모두 $n$임을 보여라($0! = 1$). 두 열은 지나는 항의 열이 같을 때 같다.
:::

:::solution
[[beta-reduction|베타 축약]]의 (1)에 의해 $\mathsf{I}$와 $v_0$에서 나가는 걸음은 없고 $\mathsf{I}v_0$에서 나가는 걸음은 $v_0$으로 가는 것 하나이다. 따라서 $\mathsf{I}v_0 \twoheadrightarrow_\beta N$인 $N$은 정확히 $\mathsf{I}v_0$과 $v_0$이다.

**1.** 베타 축약의 (3)에 의해 $M_n \twoheadrightarrow_\beta P$인 것은 정확히 $P = v_0N_1 \cdots N_n$이고 모든 $N_i$가 $\mathsf{I}v_0$이거나 $v_0$일 때이다. [[lambda-term|람다 항]]의 (7)에 의해 $N_1, \dots, N_n$이 다르면 $P$도 다르다. 자리마다 두 가지씩이므로 $2^n$개이다.

**2.** $P = v_0N_1 \cdots N_n$이 1의 항이고 $N_i = \mathsf{I}v_0$인 $i$가 $r$개라 하자. $P$에서 베타 정규형으로 가는 열은 정확히 $r!$개이고 길이가 모두 $r$임을 $r$에 대한 귀납법으로 보인다. $P = M_n$이면 $r = n$이다.

$r = 0$이면 $P = v_0v_0 \cdots v_0$이고 나가는 걸음이 없으므로 길이 $0$인 열 하나뿐이다. $r \ge 1$이라 하자. 베타 축약의 (3)에 의해 $P$에서 나가는 걸음은 정확히 $N_i = \mathsf{I}v_0$인 $i$ 하나를 골라 $v_0$으로 바꾸는 것이다. $i$가 다르면 결과도 다르므로 다음 항은 $r$개이고, 각각 $\mathsf{I}v_0$이 $r - 1$개 남는다. $P$는 베타 정규형이 아니므로 베타 정규형으로 가는 열에는 첫 걸음이 있고, 그 뒤는 귀납 가정에 의해 $(r - 1)!$개 가운데 하나이며 길이가 $r - 1$이다. 따라서 모두 $r \cdot (r - 1)! = r!$개이고 길이는 $r$이다.

[[church-rosser-theorem|처치–로서 정리]]의 (2)에 의해 $n!$개의 열은 모두 같은 항 $v_0v_0 \cdots v_0$에서 끝난다.
:::

:::exercise[정규형이 하나씩이면 합류하는가]
$\to$가 집합 $A$ 위의 관계라 하자.

1. $A$의 모든 원소가 정규형을 정확히 하나 가지면 $\to$는 합류함을 보여라.
2. "정확히 하나"를 "많아야 하나"로 바꾸면 거짓임을 보이는 예를 원소 세 개인 집합에서 찾아라.
:::

:::solution
정규형, 합류, $\twoheadrightarrow$는 [[confluence-of-a-relation|합류하는 관계]]의 것이다.

**1.** $a \twoheadrightarrow b$이고 $a \twoheadrightarrow c$라 하자. $b$가 갖는 정규형을 $b'$, $c$가 갖는 정규형을 $c'$이라 하면 합류하는 관계의 (2)에 의해 $a \twoheadrightarrow b \twoheadrightarrow b'$이고 $a \twoheadrightarrow c \twoheadrightarrow c'$이다. 곧 $b'$과 $c'$은 모두 $a$가 갖는 정규형이므로 $b' = c'$이다. $d = b'$으로 두면 $b \twoheadrightarrow d$이고 $c \twoheadrightarrow d$이다.

**2.** $A = \{1, 2, 3\}$이고 걸음이
$$1 \to 2, \quad 1 \to 3, \quad 2 \to 2, \quad 3 \to 3$$
의 넷이라 하자. 모든 원소에서 나가는 걸음이 있으므로 정규형이 하나도 없고, 따라서 원소가 갖는 정규형은 많아야 하나이다. $2$에서는 $2$로만, $3$에서는 $3$으로만 갈 수 있으므로 $2 \twoheadrightarrow d$이고 $3 \twoheadrightarrow d$인 $d$는 없다. $1 \to 2$이고 $1 \to 3$이므로 합류하지 않는다. 1의 증명에서는 $b$와 $c$가 정규형을 갖는다는 것을 썼고, 이 예에서 없는 것이 바로 그것이다.
:::

:::exercise[적용의 왼쪽 성분을 꺼내는 항]
모든 항 $M$, $N$에서 $F(MN) =_\beta M$인 항 $F$는 없음을 보여라.
:::

:::solution
그런 $F$가 있다고 하자. [[beta-reduction|베타 축약]]의 (10)에 의해 $\mathsf{I}\mathsf{I} =_\beta \mathsf{I}$이고 $(\mathsf{K}\mathsf{I})v_0 =_\beta \mathsf{I}$이다. 따라서 베타 축약의 (2)에 의해
$$F(\mathsf{I}\mathsf{I}) =_\beta F\mathsf{I} =_\beta F((\mathsf{K}\mathsf{I})v_0)$$
이다. 가정에 의해 맨 왼쪽은 $\mathsf{I}$와, 맨 오른쪽은 $\mathsf{K}\mathsf{I}$와 베타 동치이므로 $\mathsf{I} =_\beta \mathsf{K}\mathsf{I}$이다.

그런데 $\mathsf{K}\mathsf{I} = (\lambda\lambda v_1)\mathsf{I} \to_\beta (\lambda v_1)[\mathsf{I}] = \lambda\mathsf{I}$이다($\mathsf{I}$는 닫힌 항이라 밀어 올려도 그대로이다). 따라서 $\lambda v_0 =_\beta \lambda\mathsf{I}$이고, [[church-rosser-theorem|처치–로서 정리]]의 (4)에 의해 $v_0 =_\beta \mathsf{I}$이다. 이것은 원자 항과 추상화가 베타 동치가 아니라는 처치–로서 정리의 (6)에 어긋난다.

항의 모양에서 $M$을 읽는 것은 [[lambda-term|람다 항]]의 (2)에 의해 언제나 할 수 있다. 그러나 베타 동치인 항을 구별하지 못하는 람다 항으로는 할 수 없다.
:::

:::exercise[𝖲 와 𝖪 를 같게 하면]
$E$가 $\Lambda$ 위의 동치관계이고 적용과 추상화에 맞으며 $B_\beta$를 포함한다고 하자. $\mathsf{S} \mathrel{E} \mathsf{K}$이면 모든 항 $M$, $N$에서 $M \mathrel{E} N$임을 보여라. 또 $\mathsf{S}$와 $\mathsf{K}$가 베타 동치가 아님을 보여라.
:::

:::solution
[[beta-reduction|베타 축약]]의 (2)에 의해 $=_\beta$는 $E$에 포함된다. $E$가 적용에 맞으므로 $\mathsf{S} \mathrel{E} \mathsf{K}$에서 모든 항 $A$, $B$, $C$에 대하여 $\mathsf{S}ABC \mathrel{E} \mathsf{K}ABC$이다. $A = \mathsf{K}\mathsf{I}$로 두고 양쪽을 베타 축약의 (10)으로 줄인다.
$$
\begin{aligned}
\mathsf{K}(\mathsf{K}\mathsf{I})BC &=_\beta \mathsf{K}\mathsf{I}C =_\beta \mathsf{I}, \\
\mathsf{S}(\mathsf{K}\mathsf{I})BC &=_\beta \mathsf{K}\mathsf{I}C(BC) \\
&=_\beta \mathsf{I}(BC) =_\beta BC
\end{aligned}
$$
따라서 모든 $B$, $C$에서 $BC \mathrel{E} \mathsf{I}$이다. $M$이 항이면 $B = \mathsf{K}M$, $C = \mathsf{I}$로 두어 $BC =_\beta M$이므로 $M \mathrel{E} \mathsf{I}$이다. $N$도 그러하므로 $M \mathrel{E} N$이다.

$\mathsf{S} =_\beta \mathsf{K}$라면 $=_\beta$ 자신이 위의 $E$의 조건을 만족하므로 모든 항이 서로 베타 동치이다. 이것은 $v_0$과 $v_1$이 베타 동치가 아니라는 [[church-rosser-theorem|처치–로서 정리]]의 (3)에 어긋난다.
:::

:::exercise[한꺼번에 줄이기를 되풀이하기]
항 $M$에 대하여 $M^{(0)} = M$, $M^{(n+1)} = (M^{(n)})^*$로 둔다.

1. $M \to_\beta^n N$이면 $N \twoheadrightarrow_\beta M^{(n)}$임을 보여라.
2. $M$이 베타 정규형을 갖는 것은 정확히 $M^{(n)}$이 베타 정규형인 $n$이 있을 때임을 보여라. 또 $M \to_\beta^n N$이고 $N$이 베타 정규형이면 $M^{(n)} = N$임을 보여라.
3. $M^{(n+1)} = M^{(n)}$인 $n$이 있으면 $M$이 베타 정규형을 갖는다고 할 수 있는가?
:::

:::solution
[[complete-development|한꺼번에 줄이기]]의 진술을 "한꺼번에의 (1)"처럼 인용한다.

**1.** 먼저 두 가지를 적어 둔다. $n$에 대한 귀납법으로 $(M^*)^{(n)} = M^{(n+1)}$이다. 또 한꺼번에의 (3)을 $n$번 쓰면 $P \triangleright_\beta Q$일 때 $P^{(n)} \triangleright_\beta Q^{(n)}$이다.

모든 $M$, $N$에 대한 주장으로 두고 $n$에 대한 귀납법을 쓴다. $n = 0$이면 $N = M = M^{(0)}$이다. $M \to_\beta M_1 \to_\beta^n N$이라 하자. 귀납 가정에 의해 $N \twoheadrightarrow_\beta M_1^{(n)}$이다. [[parallel-beta-reduction|나란한 베타 축약]]의 (3)에 의해 $M \triangleright_\beta M_1$이므로 한꺼번에의 (1)에 의해 $M_1 \triangleright_\beta M^*$이고,
$$M_1^{(n)} \triangleright_\beta (M^*)^{(n)} = M^{(n+1)}$$
이다. 나란한 베타 축약의 (3)에 의해 $M_1^{(n)} \twoheadrightarrow_\beta M^{(n+1)}$이므로 $N \twoheadrightarrow_\beta M^{(n+1)}$이다.

**2.** 둘째 문장부터 보인다. $M \to_\beta^n N$이면 1에 의해 $N \twoheadrightarrow_\beta M^{(n)}$이다. $N$이 베타 정규형이므로 [[confluence-of-a-relation|합류하는 관계]]의 (4)에 의해 $M^{(n)} = N$이다.

따라서 $M$이 베타 정규형을 가지면 $M^{(n)}$이 베타 정규형인 $n$이 있다. 거꾸로 한꺼번에의 (3)에 의해 $M \twoheadrightarrow_\beta M^{(1)} \twoheadrightarrow_\beta \cdots \twoheadrightarrow_\beta M^{(n)}$이므로, $M^{(n)}$이 베타 정규형이면 $M$이 그것을 베타 정규형으로 갖는다.

곧 어떤 순서로든 $n$걸음에 정규형에 닿을 수 있으면, 한꺼번에 줄이기는 $n$번 안에 그 정규형에 닿는다. 베타 정규형에서는 나가는 걸음이 없어 한꺼번에의 (3)에 의해 그 뒤로는 바뀌지 않는다.

**3.** 할 수 없다. $\boldsymbol{\Omega} = (\lambda(v_0v_0))(\lambda(v_0v_0))$이면
$$\boldsymbol{\Omega}^* = (v_0v_0)[\lambda(v_0v_0)] = \boldsymbol{\Omega}$$
이므로 $n = 0$에서 $M^{(1)} = M^{(0)}$이다. 그러나 [[beta-normal-form|베타 정규형]]의 (5)에 의해 $\boldsymbol{\Omega}$는 베타 정규형을 갖지 않는다. 그래서 2에서는 값이 멈추었는지가 아니라 정규형인지를 본다.
:::

:::exercise[에타로만 이어지는 끝없이 많은 정규형]
항 $Q_n$을 $Q_0 = v_0$, $Q_{n+1} = \lambda(v_1Q_n)$으로 정한다. 다음을 보여라.

1. $\operatorname{FV}(Q_n) = \{0\}$이고 $|Q_n| = 3n + 1$이다.
2. 모든 $n$에서 $Q_n$은 베타 정규형이고 $Q_n \twoheadrightarrow_\eta v_0$이다.
3. $n \ne m$이면 $Q_n$과 $Q_m$은 베타–에타 동치이지만 베타 동치가 아니다.
:::

:::solution
**1.** $n$에 대한 귀납법을 쓴다. $n = 0$이면 $\operatorname{FV}(v_0) = \{0\}$이고 길이는 $1$이다. $n$에서 성립하면 $\operatorname{FV}(v_1Q_n) = \{0, 1\}$이므로 $\operatorname{FV}(Q_{n+1}) = \{0\}$이고, [[lambda-term|람다 항]]의 (4)에 의해 $|Q_{n+1}| = 1 + (1 + 1 + |Q_n|) = 3(n + 1) + 1$이다.

**2.** $Q_0$은 원자 항이므로 [[beta-normal-form|베타 정규형]]의 (1)에 의해 베타 정규형이다. $Q_n$이 베타 정규형이면 $v_1$은 추상화가 아니므로 같은 (1)에 의해 $v_1Q_n$과 $\lambda(v_1Q_n)$도 베타 정규형이다.

$Q_n \twoheadrightarrow_\eta v_0$도 귀납법으로 보인다. $n = 0$이면 걸음이 없다. $n$에서 성립한다고 하자. $\to_\eta$는 적용과 추상화에 맞으므로 [[confluence-of-a-relation|합류하는 관계]]의 (5)에 의해
$$Q_{n+1} = \lambda(v_1Q_n) \twoheadrightarrow_\eta \lambda(v_1v_0)$$
이다. $v_1 = \operatorname{ren}_{\mathsf{s}}(v_0)$이므로 [[eta-reduction|에타 축약]]의 (1)에 의해 $\lambda(v_1v_0) \to_\eta v_0$이다.

**3.** 2에 의해 $Q_n =_{\beta\eta} v_0 =_{\beta\eta} Q_m$이다. 1에 의해 $n \ne m$이면 길이가 달라 $Q_n \ne Q_m$이고, 둘은 서로 다른 베타 정규형이므로 [[church-rosser-theorem|처치–로서 정리]]의 (2)에 의해 베타 동치가 아니다.

$n \ge 1$이면 $Q_n$에서 나가는 에타 축약의 걸음이 있으므로 $Q_n$은 베타–에타 정규형이 아니다. 이들이 공통으로 갖는 베타–에타 정규형은 $v_0$ 하나이고, 이것은 [[church-rosser-theorem-for-beta-eta|베타–에타 축약의 처치–로서 정리]]의 (4)와 맞는다.
:::
