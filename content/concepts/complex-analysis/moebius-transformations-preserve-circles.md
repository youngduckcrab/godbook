---
title: 뫼비우스 변환은 원을 원으로 보낸다
title_en: Möbius Transformations Preserve Circles
aliases: [원의 보존, circle-preserving property, 원과 직선의 보존, 네 점이 한 원 위에 있을 조건]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "뫼비우스 변환은 확장된 복소평면의 원을 원으로, 원의 두 쪽을 두 쪽으로 보낸다. 서로 다른 세 점을 지나는 원은 하나뿐이고, 어떤 원과 그 한쪽도 다른 원과 그 한쪽으로 보낼 수 있다. 네 점이 한 원 위에 있는 것은 교차비가 실수이거나 무한원점이라는 것과 같다."
requires: [extended-complex-plane, moebius-transformation, generalized-circle, conjugate-transpose, standard-complex-inner-product, cross-ratio, three-points-determine-a-moebius-transformation]
proof: full
sources:
  - ref: beck-first-course-complex-analysis
    loc: "Möbius Transformations 절, source/sec_mobius.ptx:184–191(정리), :192–238(증명), :239–265(예); Infinity and the Cross Ratio 절, source/sec_riemannspere.ptx:228–257, :258–278(예); 연습문제 source/exercises-chap3.ptx:39–47, :66–75, :200–256, :398–443"
    checked: original
    note: "(1)의 첫 문장은 :184–191 의 정리이다. 출처는 평행이동과 상수배에서는 분명하다고 하고 1/z 에서 원의 식을 변형한다. 이 항목은 행렬로 한 번에 셈한다. (5)는 연습문제 :433–443 이고, 출처의 교차비로는 [z, z₁, z₂, z₃] 이 실수이거나 ∞ 라는 말이다. 확인 질문 '$\\mathbb{T}$는 $(z - 1)/(z + 1)$로 어디로 갑니까?'는 연습문제 :66–75((1 + z)/(1 − z) 이 단위원을 허수축으로 보낸다)와 예 :239–265 와 가깝다. (6)의 (ii)에서 원이 −d/c 를 지나는 경우는 연습문제 :39–47 이 변환 하나에서 묻는다. 확장된 평면에서 원이 원으로 가고 서로 다른 세 점이 원 하나를 정한다는 것은 sec_riemannspere.ptx:228–257 에 있고, :258–278 은 세 점의 상으로 단위원의 상을 정한다. 연습문제 :423–432 는 직선 y = a(a ≠ 0)의 1/z 에 의한 상이 중심 −i/(2a), 반지름 1/(2|a|) 인 원임을 보이게 하는 것으로 예시 '역수로 옮긴 원'과 같은 종류의 계산이다."
  - ref: lebl-guide-complex-analysis
    loc: "1.4절 Linear fractional transformations, Exercise 1.4.3, 1.4.4 (p.22); 1.5절 Cross ratio, Exercise 1.5.2, 1.5.4 (p.25)"
    checked: original
    note: "(1)은 Exercise 1.4.3, (4)에서 한 원을 실수축으로 둔 경우는 Exercise 1.4.4 이다. (5)의 네 점이 서로 다른 경우는 Exercise 1.5.2 이고, Exercise 1.5.4 는 세 점을 지나는 원의 식을 교차비로 구하게 한다. 출처는 네 문제의 증명을 적지 않았다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
확장된 복소평면 $\mathbb{P}^1(\mathbb{C})$, 함수 $\jmath(z) = [z : 1]$, 무한원점 $[1 : 0]$은 [[extended-complex-plane|확장된 복소평면]]의 것이고, 행렬 $N \in GL_2(\mathbb{C})$가 정하는 뫼비우스 변환과 $NP$는 [[moebius-transformation|뫼비우스 변환]]의 것이다. $\mathbb{P}^1(\mathbb{C})$의 원, $\det H < 0$인 $2 \times 2$ 에르미트 행렬 $H$가 정하는 원 $\operatorname{Zer}(H)$, 원의 두 쪽, $\mathbb{C}$의 원과 직선은 [[generalized-circle|ℙ¹(ℂ) 의 원]]의 것이다. $H^*$는 [[conjugate-transpose|켤레전치]], $\langle \cdot, \cdot \rangle$은 [[standard-complex-inner-product|ℂⁿ 의 표준내적]], $(P_1, P_2; P_3, P_4)$는 [[cross-ratio|교차비]]이다. $E \subseteq \mathbb{P}^1(\mathbb{C})$이면 $NE = \{NP : P \in E\}$로 쓴다.

다음이 성립한다. 아래에서 $N = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in GL_2(\mathbb{C})$이다.

1. (원의 상) $H$가 $\det H < 0$인 $2 \times 2$ 에르미트 행렬이면 $H' = (N^{-1})^*HN^{-1}$도 그렇고
   $$
   N\operatorname{Zer}(H) = \operatorname{Zer}(H')
   $$
   이다. 따라서 뫼비우스 변환은 $\mathbb{P}^1(\mathbb{C})$의 원을 $\mathbb{P}^1(\mathbb{C})$의 원으로 보낸다.
2. (두 쪽의 상) (1)에서 $\langle H'(Nv), Nv \rangle = \langle Hv, v \rangle$이다. 따라서 뫼비우스 변환은 원의 두 쪽을 그 상인 원의 두 쪽으로 보낸다.
3. (세 점을 지나는 원) $\mathbb{P}^1(\mathbb{C})$의 서로 다른 세 점을 품는 $\mathbb{P}^1(\mathbb{C})$의 원은 정확히 하나이다.
4. (원끼리 옮기기) $E$, $E'$이 $\mathbb{P}^1(\mathbb{C})$의 원이고 $S$가 $E$의 한쪽, $S'$이 $E'$의 한쪽이면, $NE = E'$이고 $NS = S'$인 $N \in GL_2(\mathbb{C})$가 있다.
5. (한 원 위의 네 점) $P_2$, $P_3$, $P_4$가 서로 다른 점이고 $P$가 아무 점이라 하자. $P$가 $P_2$, $P_3$, $P_4$를 품는 $\mathbb{P}^1(\mathbb{C})$의 원 위에 있는 것은 정확히 $(P, P_2; P_3, P_4)$가 $\{\jmath(t) : t \in \mathbb{R}\} \cup \{[1 : 0]\}$에 속할 때이다. 따라서 서로 다른 네 점이 한 원 위에 있는 것은 정확히 그 교차비가 실수 $t$에 대하여 $\jmath(t)$일 때이다.
6. (복소평면에서) $A$가 $\mathbb{C}$의 원이거나 직선이라 하고 $f(z) = (az + b)/(cz + d)$라 하자.
   - (i) $c = 0$이면 $f(A)$는 $A$가 원일 때 원이고 직선일 때 직선이다.
   - (ii) $c \ne 0$이고 $A$가 원이면, $-d/c \notin A$일 때 $f(A)$는 원이고, $-d/c \in A$일 때 $f(A - \{-d/c\})$는 직선이다.
   - (iii) $c \ne 0$이고 $A$가 직선이면, $-d/c \notin A$일 때 $f(A)$는 $a/c$를 지나는 어떤 원에서 $a/c$를 뺀 것이고, $-d/c \in A$일 때 $f(A - \{-d/c\})$는 $a/c$를 지나는 어떤 직선에서 $a/c$를 뺀 것이다.
:::

:::english
The extended complex plane $\mathbb{P}^1(\mathbb{C})$, the function $\jmath(z) = [z : 1]$ and the point at infinity $[1 : 0]$ are those of the entry on the extended complex plane; the Möbius transformation determined by a matrix $N \in GL_2(\mathbb{C})$ and $NP$ are those of the entry on Möbius transformations. Circles of $\mathbb{P}^1(\mathbb{C})$, the circle $\operatorname{Zer}(H)$ given by a $2 \times 2$ Hermitian matrix $H$ with $\det H < 0$, the two sides of a circle, and circles and lines of $\mathbb{C}$ are those of the entry on circles of $\mathbb{P}^1(\mathbb{C})$. $H^*$ is the conjugate transpose, $\langle \cdot, \cdot \rangle$ the standard inner product, and $(P_1, P_2; P_3, P_4)$ the cross-ratio. For $E \subseteq \mathbb{P}^1(\mathbb{C})$ we write $NE = \{NP : P \in E\}$.

The following hold. Below, $N = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in GL_2(\mathbb{C})$.

1. (Image of a circle) If $H$ is a $2 \times 2$ Hermitian matrix with $\det H < 0$, then so is $H' = (N^{-1})^*HN^{-1}$, and
   $$
   N\operatorname{Zer}(H) = \operatorname{Zer}(H').
   $$
   Hence a Möbius transformation sends circles of $\mathbb{P}^1(\mathbb{C})$ to circles of $\mathbb{P}^1(\mathbb{C})$.
2. (Images of the two sides) In (1) we have $\langle H'(Nv), Nv \rangle = \langle Hv, v \rangle$. Hence a Möbius transformation sends the two sides of a circle to the two sides of its image.
3. (The circle through three points) There is exactly one circle of $\mathbb{P}^1(\mathbb{C})$ containing three given distinct points of $\mathbb{P}^1(\mathbb{C})$.
4. (Moving circles to circles) If $E$, $E'$ are circles of $\mathbb{P}^1(\mathbb{C})$, $S$ is a side of $E$ and $S'$ is a side of $E'$, then there is $N \in GL_2(\mathbb{C})$ with $NE = E'$ and $NS = S'$.
5. (Four points on a circle) Let $P_2$, $P_3$, $P_4$ be distinct points and $P$ any point. Then $P$ lies on the circle of $\mathbb{P}^1(\mathbb{C})$ containing $P_2$, $P_3$, $P_4$ exactly when $(P, P_2; P_3, P_4)$ belongs to $\{\jmath(t) : t \in \mathbb{R}\} \cup \{[1 : 0]\}$. Hence four distinct points lie on one circle exactly when their cross-ratio is $\jmath(t)$ for a real number $t$.
6. (In the complex plane) Let $A$ be a circle or a line of $\mathbb{C}$ and let $f(z) = (az + b)/(cz + d)$.
   - (i) If $c = 0$, then $f(A)$ is a circle if $A$ is a circle and a line if $A$ is a line.
   - (ii) If $c \ne 0$ and $A$ is a circle, then $f(A)$ is a circle when $-d/c \notin A$, and $f(A - \{-d/c\})$ is a line when $-d/c \in A$.
   - (iii) If $c \ne 0$ and $A$ is a line, then $f(A)$ is a circle through $a/c$ with $a/c$ removed when $-d/c \notin A$, and $f(A - \{-d/c\})$ is a line through $a/c$ with $a/c$ removed when $-d/c \in A$.
:::

## 직관

뫼비우스 변환은 평행이동, 상수를 곱하는 것, 역수를 취하는 것으로 나뉘고, 앞의 둘은 원을 원으로, 직선을 직선으로 보냅니다. 새로운 것은 역수입니다. 원의 식 $\alpha|z|^2 + 2\operatorname{Re}(\overline{\beta}z) + \gamma = 0$을 $|z|^2$으로 나누고 $w = 1/z$로 쓰면 $\alpha + 2\operatorname{Re}(\overline{\beta}\,\overline{w}) + \gamma|w|^2 = 0$입니다. 같은 꼴이고, 양 끝의 계수가 자리를 바꾸었습니다. 그래서 $0$을 지나는 원($\gamma = 0$)은 직선이 되고 직선($\alpha = 0$)은 $0$을 지나는 원이나 직선이 됩니다.

(6)을 외울 필요는 없습니다. 상이 무한원점을 품으면 직선, 아니면 원입니다. 무한원점으로 가는 점은 $\jmath(-d/c)$이므로 원이 그 점을 지나는지만 보면 됩니다.

원의 상을 구할 때는 식을 셈하지 않아도 되는 일이 많습니다. (3)에 의해 원 위의 세 점이 어디로 가는지만 알면 상이 정해지고, (2)에 의해 어느 쪽이 어느 쪽으로 가는지는 한 점만 넣어 보면 됩니다.

## 증명

:::idea
$\langle Hv, v \rangle$에 $v = N^{-1}w$를 넣으면 $\langle (N^{-1})^*HN^{-1}w, w \rangle$이다. 나머지는 세 점을 $\jmath(1)$, $\jmath(0)$, $[1 : 0]$으로 옮겨서 본다. 이 세 점을 품는 원은 실수축에 무한원점을 더한 것뿐이다.
:::

:::hint
(3)과 (5)에는 교차비의 (5)의 변환, 곧 점 $P$를 $(P, P_2; P_3, P_4)$로 보내는 변환을 쓴다.
:::

:::proof
$E_0 = \{\jmath(t) : t \in \mathbb{R}\} \cup \{[1 : 0]\}$으로 두자($E_0$은 이 증명 안의 이름이다). ℙ¹(ℂ) 의 원의 (6)에 의해 이것은 $\mathbb{P}^1(\mathbb{C})$의 원이다.

**(1), (2)** 켤레전치의 (2)에 의해 $H'^* = (N^{-1})^*H^*N^{-1} = H'$이다. $\det (N^{-1})^*$는 $\det N^{-1}$의 켤레이므로 $\det H' = |\det N|^{-2}\det H < 0$이다. $v \in \mathbb{C}^2$이면 켤레전치의 (4)에 의해
$$
\begin{aligned}
\langle H'Nv, Nv \rangle &= \langle (N^{-1})^*Hv, Nv \rangle \\
&= \langle Hv, N^{-1}Nv \rangle \\
&= \langle Hv, v \rangle
\end{aligned}
$$
이다. 따라서 $[v]$에서의 부호와 $N[v]$에서의 부호가 같고, $N$이 정하는 변환이 전단사이므로 (1)과 (2)가 나온다.

**(3)** 먼저 세 점이 $\jmath(1)$, $\jmath(0)$, $[1 : 0]$인 경우를 보자. $E_0$은 세 점을 품는다. $H = \begin{pmatrix} \alpha & \beta \\ \overline{\beta} & \gamma \end{pmatrix}$가 정하는 원이 세 점을 품으면 $[1 : 0]$에서 $\alpha = 0$, $\jmath(0)$에서 $\gamma = 0$, $\jmath(1)$에서 $2\operatorname{Re}\beta = 0$이다. 따라서 $\beta = si$인 실수 $s \ne 0$이 있고, $H$는 $E_0$을 정하는 행렬 $\begin{pmatrix} 0 & i \\ -i & 0 \end{pmatrix}$의 $s$배이므로 $\operatorname{Zer}(H) = E_0$이다. 일반의 경우에는 [[three-points-determine-a-moebius-transformation|세 점의 값이 뫼비우스 변환을 정한다]]의 (2)로 주어진 세 점을 $\jmath(1)$, $\jmath(0)$, $[1 : 0]$으로 보내는 $M$을 잡는다. (1)에 의해 $M$은 주어진 세 점을 품는 원과 $\jmath(1)$, $\jmath(0)$, $[1 : 0]$을 품는 원을 일대일로 짝짓는다.

**(4)** $\mathbb{P}^1(\mathbb{C})$의 원은 무한집합이므로 $E$와 $E'$에서 각각 서로 다른 세 점을 잡을 수 있다. $E$의 세 점을 $\jmath(1)$, $\jmath(0)$, $[1 : 0]$으로 보내는 $M$과 $E'$의 세 점을 그렇게 보내는 $M'$을 잡으면, (1)과 (3)에 의해 $ME = E_0 = M'E'$이다. (2)에 의해 $MS$와 $M'S'$은 $E_0$의 한쪽이다. $E_0$의 두 쪽은 $\{\jmath(z) : \operatorname{Im} z > 0\}$과 $\{\jmath(z) : \operatorname{Im} z < 0\}$이고, $\jmath(z)$를 $\jmath(-z)$로 보내는 변환 $\begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$은 $E_0$을 자기 자신으로 보내면서 두 쪽을 맞바꾼다. $MS = M'S'$이면 $N = M'^{-1}M$이, 아니면 $N = M'^{-1}\begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}M$이 구하는 것이다.

**(5)** [[cross-ratio|교차비]]의 (5)에 의해 $P$를 $(P, P_2; P_3, P_4)$로 보내는 함수는 어떤 $K \in GL_2(\mathbb{C})$가 정하는 뫼비우스 변환이고, $P_2$, $P_3$, $P_4$를 $\jmath(1)$, $\jmath(0)$, $[1 : 0]$으로 보낸다. $E$가 $P_2$, $P_3$, $P_4$를 품는 원이면 (1)과 (3)에 의해 $KE = E_0$이다. 따라서 $P \in E$인 것은 정확히 $KP \in E_0$일 때이다. 네 점이 서로 다르면 교차비의 (2)의 (iii)에 의해 교차비는 $[1 : 0]$이 아니다.

**(6)** $A$가 원이면 $E = \jmath(A)$, 직선이면 $E = \jmath(A) \cup \{[1 : 0]\}$으로 두자. (1)에 의해 $NE$는 $\mathbb{P}^1(\mathbb{C})$의 원이므로, $B = \{w \in \mathbb{C} : \jmath(w) \in NE\}$는 $[1 : 0] \notin NE$이면 원이고 $[1 : 0] \in NE$이면 직선이다(ℙ¹(ℂ) 의 원의 (1)). 뫼비우스 변환의 (1)에 의해, $c = 0$이면 $N$은 $[1 : 0]$을 고정하고, $c \ne 0$이면 $N\jmath(-d/c) = [1 : 0]$이고 $N[1 : 0] = \jmath(a/c)$이다.

$c = 0$이면 $[1 : 0] \in NE$인 것은 정확히 $[1 : 0] \in E$일 때이고 $B = f(A)$이다. $c \ne 0$이면 $[1 : 0] \in NE$인 것은 정확히 $-d/c \in A$일 때이다. $A$가 원이면 $NE$의 점 가운데 $[1 : 0]$이 아닌 것은 $\jmath(f(z))$($z \in A$, $z \ne -d/c$) 전체이므로 $B = f(A - \{-d/c\})$이다. $A$가 직선이면 여기에 $N[1 : 0] = \jmath(a/c)$가 더해지므로 $B = f(A - \{-d/c\}) \cup \{a/c\}$이고, $N$이 정하는 변환이 단사이므로 $a/c$는 $f(A - \{-d/c\})$에 속하지 않는다.
:::

## 예시와 반례

:::example[역수로 옮긴 원]
$A$가 중심이 $2$이고 반지름이 $1$인 원이면 $H = \begin{pmatrix} 1 & -2 \\ -2 & 3 \end{pmatrix}$입니다. 역수에 해당하는 $R = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$은 $R^{-1} = R^* = R$이므로 $H' = RHR = \begin{pmatrix} 3 & -2 \\ -2 & 1 \end{pmatrix}$입니다. 상은 중심이 $2/3$이고 반지름이 $\sqrt{4 - 3}/3 = 1/3$인 원입니다. $A$ 위의 $1$과 $3$이 $1$과 $1/3$으로 가는 것과 맞습니다.
:::

:::example[한 원 위에 있는지 교차비로 보기]
$0$, $1$, $i$, $1 + i$의 교차비는
$$
\frac{(i - 0)(1 + i - 1)}{(i - 1)(1 + i - 0)} = \frac{-1}{-2} = \frac{1}{2}
$$
이고 실수입니다. 네 점은 정사각형의 꼭짓점이고 한 원 위에 있습니다. $0$, $1$, $i$, $2$의 교차비는 $(1 - i)/4$이므로 네 점을 함께 지나는 원도 직선도 없습니다. 실제로 $0$, $1$, $2$는 한 직선 위에 있고 $i$는 그 위에 있지 않습니다.
:::

:::counterexample[중심이 중심으로 가지 않는 예]
첫 예에서 $A$의 중심 $2$는 역수로 $1/2$이 되지만 상인 원의 중심은 $2/3$입니다. (1)은 원 위의 점에 관한 말이고 중심에 대해서는 아무 말도 하지 않습니다.
:::

:::counterexample[두 원을 한꺼번에 옮기기]
(4)에 의해 원 하나는 아무 원으로나 보낼 수 있습니다. 두 원을 한꺼번에는 그렇지 않습니다. 중심이 모두 $0$이고 반지름이 $1$과 $2$인 두 원을, 중심이 모두 $0$이고 반지름이 $1$과 $3$인 두 원으로 보내는 뫼비우스 변환은 없습니다. 두 원의 행렬을 $H_1$, $H_2$라 하고 $M = H_1^{-1}H_2$의 $(\operatorname{tr} M)^2/\det M$을 봅시다. 여기서 $\operatorname{tr}$는 두 대각성분의 합이고, $2 \times 2$ 행렬에서 $\operatorname{tr}(XY) = \operatorname{tr}(YX)$입니다. (1)에 의해 $N$으로 옮기면 $M$은 $NMN^{-1}$이 되고, 행렬을 $0$이 아닌 실수배 하면 $M$도 실수배가 되므로 이 수는 그대로입니다. $H_1$과 $H_2$를 바꾸면 $M$이 $M^{-1}$이 되지만 이때도 값이 같습니다. 반지름이 $1$과 $\rho$이면 $M = \begin{pmatrix} 1 & 0 \\ 0 & \rho^2 \end{pmatrix}$이고 값은 $(1 + \rho^2)^2/\rho^2$입니다. $\rho = 2$이면 $25/4$, $\rho = 3$이면 $100/9$입니다.
:::

## 확인 질문

:::check[$\mathbb{T}$는 $(z - 1)/(z + 1)$로 어디로 갑니까?]
$-1$이 $\mathbb{T}$ 위에 있으므로 (6)의 (ii)에 의해 $\mathbb{T} - \{-1\}$의 상은 직선입니다. $1$은 $0$으로, $i$는 $(i - 1)/(i + 1) = i$로 가므로 상은 허수축입니다. $0$이 $-1$로 가므로 (2)에 의해 원판 $|z| < 1$은 $\operatorname{Re} w < 0$인 반평면으로 갑니다.
:::

:::check[직선이 직선으로 가는 것은 언제입니까?]
$c = 0$이거나, $c \ne 0$이고 직선이 $-d/c$를 지날 때입니다. 뒤의 경우에는 한 점씩 빠집니다. 예를 들어 $1/z$에서는 $-d/c = 0$이므로 $0$을 지나는 직선만 직선으로 갑니다. $0$을 지나지 않는 직선은 $0$을 지나는 원에서 $0$을 뺀 것으로 갑니다.
:::
