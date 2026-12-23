---
title: 퀀들
title_en: Quandle
aliases: [퀀들 연산, 이면체 퀀들, 켤레 퀀들, 알렉산더 퀀들, 자명한 퀀들, 부분 퀀들, 퀀들 준동형, dihedral quandle, conjugation quandle, Alexander quandle, trivial quandle, subquandle, quandle homomorphism]
kind: theorem
field: low-dimensional-topology
msc: ["57K12", "20N02"]
level: undergrad
summary: 퀀들은 공집합이 아닌 집합과 그 위의 이항연산으로서 세 조건을 만족하는 것이다. 자기 자신과 셈하면 그대로이고, 오른쪽에서 셈하는 것을 되돌릴 수 있고, 오른쪽에서 셈하는 것이 연산을 지킨다. 아벨군의 이면체 퀀들, 군의 켤레 퀀들, 가군의 알렉산더 퀀들이 예이다.
requires: [set, subset, function, function-composition, injective-surjective-bijective, inverse-function, finite-set, subset-of-finite-set, binary-operation, group, power-in-a-group, number-groups, group-homomorphism, normal-subgroup, integers-modulo-n, ring, field, module, module-homomorphism, modules-vector-spaces-and-abelian-groups]
proof: full
sources:
  - ref: carter-quandle-ideas
    loc: "Definition 2.1과 그 뒤 문단, pp. 3–4; Example 2.1, p. 4"
    checked: original
    note: "세 조건은 출처의 Definition 2.1 의 (I), (II), (III)이다. 출처는 공집합을 따로 말하지 않고, 이 항목은 공집합을 뺀다. 출처는 역연산도 퀀들이라는 것을 독자에게 확인하라고 하며, 그 확인이 (1)의 (iii)이다. Example 2.1 은 켤레 연산, 알렉산더 퀀들, 이면체 퀀들을 예로 든다. 출처의 'Conj(G)' 는 연산이 'bab^{-1}' 인 것이고, 이 항목의 켤레 퀀들은 b^{-1}ab 이다. 출처도 같은 예에서 b^{-n}ab^n 꼴을 함께 적는다. 출처의 알렉산더 퀀들은 로랑 다항식환 ℤ[t, t^{-1}] 위의 가군에서 정한 것이고, (5)는 단위원을 갖는 가환환과 그 가역원 하나로 적었다. 출처의 이면체 퀀들은 {0, 1, …, n−1} 위의 것이고 (3)은 아벨군 전체로 적었다. 출처는 함수를 인수의 오른쪽에 쓴다. Example 2.1 은 이면체 퀀들을 정n각형의 반사 전체에 켤레 연산을 준 것으로도, t = −1 인 알렉산더 퀀들로도 볼 수 있다고 적는다. 뒤의 것은 (5)의 t = −1 인 경우와 같고, 앞의 것은 켤레로 닫힌 부분집합을 쓰는 점에서 예시 '대칭군의 호환' 과 견줄 만하다."
  - ref: przytycki-trieste-look
    loc: "3절의 (2)와 Fig. 2.14, p. 34; 2절 끝의 'second generalization' 문단, p. 33"
    checked: original
    note: "출처는 색을 붙이는 규칙이 움직임에서 유지되려면 연산이 어떤 등식을 만족해야 하는지를 묻고, 세 번째 움직임에서 자기 분배의 등식이 나온다는 것을 그림으로 보인다. 가장 간단한 예로 ℤ_p 의 2b − a 를 든다. 33쪽에는 가역원 t 로 적은 색칠 규칙 c = (1 − t)a + tb 가 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
**정의.** $Q$가 공집합이 아닌 [[set|집합]]이고 $\triangleleft$가 $Q$ 위의 [[binary-operation|이항연산]]이라 하자. 다음 세 조건이 성립하면 $(Q, \triangleleft)$를, 연산이 분명하면 $Q$를 **퀀들**(quandle)이라 한다.

- (제자리) 모든 $a \in Q$에서 $a \triangleleft a = a$이다.
- (되돌림) 모든 $b \in Q$에서, $x$를 $x \triangleleft b$로 보내는 함수 $Q \to Q$는 [[injective-surjective-bijective|전단사]]이다.
- (자기 분배) 모든 $a, b, c \in Q$에서 $(a \triangleleft b) \triangleleft c = (a \triangleleft c) \triangleleft (b \triangleleft c)$이다.

$x \triangleleft b$는 "$x$가 $b$의 밑을 지나며 바뀐 것"으로 읽는다. 이 기호는 [[normal-subgroup|정규부분군]]을 나타내는 기호로 쓰이지 않는다.

**역연산.** (되돌림)에 의해 $a, b \in Q$마다 $x \triangleleft b = a$인 $x \in Q$가 꼭 하나 있다. 그 $x$를 $a \triangleleft^{-} b$로 쓴다.

**준동형.** $(Q, \triangleleft)$와 $(Q', \triangleleft')$이 퀀들이라 하자. 함수 $h : Q \to Q'$이 모든 $a, b \in Q$에서 $h(a \triangleleft b) = h(a) \triangleleft' h(b)$를 만족하면 $h$를 **퀀들 준동형**이라 한다.

다음이 성립한다.

1. (역연산) $Q$가 퀀들이고 $a, b, c \in Q$라 하자.
   - (i) $(a \triangleleft b) \triangleleft^{-} b = a$이고 $(a \triangleleft^{-} b) \triangleleft b = a$이다.
   - (ii) $a \triangleleft^{-} a = a$이다.
   - (iii) $(Q, \triangleleft^{-})$도 퀀들이고, 그 역연산은 $\triangleleft$이다.
2. (작은 예) 원소가 하나인 집합 위의 하나뿐인 이항연산은 퀀들이다. 공집합이 아닌 집합 $Q$에서 모든 $a, b$에 대하여 $a \triangleleft b = a$로 두면 퀀들이고, 이것을 **자명한 퀀들**이라 한다.
3. (이면체 퀀들) $A$가 [[number-groups|덧셈 표기]]로 쓰는 [[group|아벨군]]이면 $A$는 $a \triangleleft b = 2b - a$로 퀀들이다. 여기서 $2b = b + b$이다. 이것을 $\operatorname{Di}(A)$로 쓰고 $A$의 **이면체 퀀들**이라 한다. $\operatorname{Di}(A)$에서는 $a \triangleleft^{-} b = a \triangleleft b$이다. $\operatorname{Di}(A)$가 자명한 퀀들인 것은 정확히 모든 $a \in A$에서 $2a = 0$일 때이다. 특히 $n$이 자연수일 때 $\operatorname{Di}(\mathbb{Z}_n)$이 자명한 퀀들인 것은 정확히 $n = 1$이거나 $n = 2$일 때이다.
4. (켤레 퀀들) $G$가 [[group|군]]이면 $G$는 $a \triangleleft b = b^{-1}ab$로 퀀들이다. 이것을 $\operatorname{Conj}(G)$로 쓰고 $G$의 **켤레 퀀들**이라 한다. 여기서는 $a \triangleleft^{-} b = bab^{-1}$이다. $\operatorname{Conj}(G)$가 자명한 퀀들인 것은 정확히 $G$가 아벨군일 때이다.
5. (알렉산더 퀀들) $R$가 단위원을 갖는 가환환이고 $t \in R$가 [[field|가역원]]이며 $M$이 $R$-[[module|가군]]이면, $M$은 $a \triangleleft b = ta + (1 - t)b$로 퀀들이다. 이것을 $\operatorname{Alex}_t(M)$으로 쓰고 **알렉산더 퀀들**이라 한다. 여기서는 $a \triangleleft^{-} b = t^{-1}a + (1 - t^{-1})b$이다. $t = 1$이면 자명한 퀀들이고, $t = -1$이면 덧셈군 $(M, +)$의 이면체 퀀들 $\operatorname{Di}(M)$이다. 특히 아벨군 $A$를 $\mathbb{Z}$-가군으로 보면 $\operatorname{Di}(A) = \operatorname{Alex}_{-1}(A)$이다.
6. (부분 퀀들) $Q$가 퀀들이고 $H$가 $Q$의 공집합이 아닌 부분집합이며, 모든 $a, b \in H$에서 $a \triangleleft b \in H$이고 $a \triangleleft^{-} b \in H$라 하자. 그러면 $H$는 $\triangleleft$를 $H$로 제한한 연산으로 퀀들이다. $H$가 유한집합이면 $a \triangleleft b \in H$만 확인하면 된다.
7. (준동형)
   - (i) $h : Q \to Q'$이 퀀들 준동형이면 모든 $a, b \in Q$에서 $h(a \triangleleft^{-} b) = h(a) \triangleleft'^{-} h(b)$이다.
   - (ii) 항등함수, 퀀들 준동형의 합성, 모든 값이 같은 함수 $Q \to Q'$은 퀀들 준동형이다.
   - (iii) $\varphi : G \to G'$이 [[group-homomorphism|군 준동형]]이면 $\varphi$는 $\operatorname{Conj}(G)$에서 $\operatorname{Conj}(G')$으로의 퀀들 준동형이다. $\varphi : A \to A'$이 덧셈 표기로 쓰는 아벨군 사이의 군 준동형이면 $\varphi$는 $\operatorname{Di}(A)$에서 $\operatorname{Di}(A')$으로의 퀀들 준동형이다.
   - (iv) (5)의 $R$, $t$에 대하여 $\varphi : M \to M'$이 [[module-homomorphism|R-준동형]]이면 $\varphi$는 $\operatorname{Alex}_t(M)$에서 $\operatorname{Alex}_t(M')$으로의 퀀들 준동형이다.
:::

:::english
**Definition.** Let $Q$ be a nonempty set and $\triangleleft$ a binary operation on $Q$. If the following three conditions hold, then $(Q, \triangleleft)$, or simply $Q$ when the operation is clear, is called a **quandle**.

- (Fixed) $a \triangleleft a = a$ for all $a \in Q$.
- (Undo) For every $b \in Q$ the function $Q \to Q$ sending $x$ to $x \triangleleft b$ is a bijection.
- (Self-distributive) $(a \triangleleft b) \triangleleft c = (a \triangleleft c) \triangleleft (b \triangleleft c)$ for all $a, b, c \in Q$.

Read $x \triangleleft b$ as "what $x$ becomes after passing under $b$". The symbol is not used here for normal subgroups.

**Inverse operation.** By (undo), for all $a, b \in Q$ there is exactly one $x \in Q$ with $x \triangleleft b = a$. We write $a \triangleleft^{-} b$ for this $x$.

**Homomorphisms.** Let $(Q, \triangleleft)$ and $(Q', \triangleleft')$ be quandles. If a function $h : Q \to Q'$ satisfies $h(a \triangleleft b) = h(a) \triangleleft' h(b)$ for all $a, b \in Q$, then $h$ is called a **quandle homomorphism**.

The following hold.

1. (Inverse operation) Let $Q$ be a quandle and $a, b, c \in Q$.
   - (i) $(a \triangleleft b) \triangleleft^{-} b = a$ and $(a \triangleleft^{-} b) \triangleleft b = a$.
   - (ii) $a \triangleleft^{-} a = a$.
   - (iii) $(Q, \triangleleft^{-})$ is also a quandle, and its inverse operation is $\triangleleft$.
2. (Small examples) The only binary operation on a set with one element makes it a quandle. If $Q$ is a nonempty set and $a \triangleleft b = a$ for all $a, b$, then $Q$ is a quandle, called a **trivial quandle**.
3. (Dihedral quandles) If $A$ is an abelian group written additively, then $A$ is a quandle with $a \triangleleft b = 2b - a$, where $2b = b + b$. It is written $\operatorname{Di}(A)$ and called the **dihedral quandle** of $A$. In $\operatorname{Di}(A)$ we have $a \triangleleft^{-} b = a \triangleleft b$. $\operatorname{Di}(A)$ is a trivial quandle exactly when $2a = 0$ for all $a \in A$. In particular, for a natural number $n$, $\operatorname{Di}(\mathbb{Z}_n)$ is a trivial quandle exactly when $n = 1$ or $n = 2$.
4. (Conjugation quandles) If $G$ is a group, then $G$ is a quandle with $a \triangleleft b = b^{-1}ab$. It is written $\operatorname{Conj}(G)$ and called the **conjugation quandle** of $G$. Here $a \triangleleft^{-} b = bab^{-1}$. $\operatorname{Conj}(G)$ is a trivial quandle exactly when $G$ is abelian.
5. (Alexander quandles) If $R$ is a commutative ring with identity, $t \in R$ is a unit and $M$ is an $R$-module, then $M$ is a quandle with $a \triangleleft b = ta + (1 - t)b$. It is written $\operatorname{Alex}_t(M)$ and called an **Alexander quandle**. Here $a \triangleleft^{-} b = t^{-1}a + (1 - t^{-1})b$. If $t = 1$ it is a trivial quandle, and if $t = -1$ it is the dihedral quandle $\operatorname{Di}(M)$ of the additive group $(M, +)$. In particular, regarding an abelian group $A$ as a $\mathbb{Z}$-module we have $\operatorname{Di}(A) = \operatorname{Alex}_{-1}(A)$.
6. (Subquandles) Let $Q$ be a quandle and $H$ a nonempty subset of $Q$ such that $a \triangleleft b \in H$ and $a \triangleleft^{-} b \in H$ for all $a, b \in H$. Then $H$ is a quandle under the restriction of $\triangleleft$ to $H$. If $H$ is a finite set, it is enough to check $a \triangleleft b \in H$.
7. (Homomorphisms)
   - (i) If $h : Q \to Q'$ is a quandle homomorphism, then $h(a \triangleleft^{-} b) = h(a) \triangleleft'^{-} h(b)$ for all $a, b \in Q$.
   - (ii) Identity functions, compositions of quandle homomorphisms, and functions $Q \to Q'$ all of whose values are equal are quandle homomorphisms.
   - (iii) If $\varphi : G \to G'$ is a group homomorphism, then $\varphi$ is a quandle homomorphism from $\operatorname{Conj}(G)$ to $\operatorname{Conj}(G')$. If $\varphi : A \to A'$ is a group homomorphism between abelian groups written additively, then $\varphi$ is a quandle homomorphism from $\operatorname{Di}(A)$ to $\operatorname{Di}(A')$.
   - (iv) With $R$ and $t$ as in (5), if $\varphi : M \to M'$ is an $R$-homomorphism, then $\varphi$ is a quandle homomorphism from $\operatorname{Alex}_t(M)$ to $\operatorname{Alex}_t(M')$.
:::

## 직관

색칠의 규칙 $2b - a$에서 색이 꼭 수일 필요가 있을까요? 끈이 다른 가닥의 밑을 지날 때 색이 바뀌는데, 새 색은 지나온 색 $a$와 위 가닥의 색 $b$로 정해집니다. 그 규칙을 $a \triangleleft b$라 쓰고, 규칙이 갖추어야 할 것만 남겨 봅시다.

끈이 자기 자신의 밑을 지나며 만든 작은 고리는 펴도 되는 것이어야 합니다. 고리를 펴면 앞뒤가 같은 끈이므로 색도 같아야 합니다. 그것이 $a \triangleleft a = a$입니다. 다른 가닥의 밑으로 들어갔다가 곧바로 되돌아 나온 끈은 처음 색을 되찾아야 합니다. 그것이 되돌림입니다. 자기 분배는 세 가닥이 겹쳐 있을 때 맨 위 가닥을 어느 쪽으로 밀어 놓아도 맨 아래 가닥의 색이 같다는 말입니다. 세 조건은 이렇게 라이데마이스터 움직임 셋에서 하나씩 나옵니다. 이 문단은 까닭을 말로 적은 것이고, 증명은 [[colorings-are-invariant|색칠의 수는 불변량이다]]에 있습니다.

군의 곱과 견주면 퀀들의 연산은 낯섭니다. 항등원이 없고, 보통 결합법칙도 교환법칙도 성립하지 않습니다. $a \triangleleft b$에서 $a$와 $b$의 구실이 다르기 때문입니다. $b$는 움직이게 하는 쪽이고 $a$는 움직이는 쪽입니다. 자기 분배는 "$c$로 움직이는 일이 연산을 지킨다"로 읽을 수 있습니다. 켤레 $b^{-1}ab$가 군의 곱을 지키는 것과 같은 모습입니다.

## 증명

:::idea
세 예는 연산을 그대로 대입해 셈한다. 이면체 퀀들은 알렉산더 퀀들에서 $t = -1$인 경우이므로 따로 셈하지 않아도 된다. 역연산이 퀀들이라는 것은 자기 분배의 등식에 되돌림을 거듭 써서 얻는다.
:::

:::hint
(1)의 (iii)에서는 $x = a \triangleleft^{-} c$, $y = b \triangleleft^{-} c$로 두고 $(x \triangleleft^{-} y) \triangleleft c$를 셈해 보세요.
:::

:::proof
**(1)** (i) $x = a \triangleleft b$는 $x \triangleleft^{-} b$의 정의에서 $a \triangleleft b = x$를 만족하는 하나뿐인 원소가 $a$라는 뜻이므로 $(a \triangleleft b) \triangleleft^{-} b = a$이다. 둘째 등식은 $\triangleleft^{-}$의 정의 그대로이다.

(ii) (제자리)에 의해 $a \triangleleft a = a$이므로, $x \triangleleft a = a$인 하나뿐인 $x$는 $a$이다.

(iii) (제자리)는 (ii)이다. (i)에 의해 $x$를 $x \triangleleft^{-} b$로 보내는 함수와 $x$를 $x \triangleleft b$로 보내는 함수는 서로 역이므로 전단사이고, $\triangleleft^{-}$의 역연산은 $\triangleleft$이다. (자기 분배)를 보이자. $x = a \triangleleft^{-} c$, $y = b \triangleleft^{-} c$, $z = x \triangleleft^{-} y$로 두면 $z \triangleleft y = x$이다. $\triangleleft$의 (자기 분배)에 의해
$$
\begin{aligned}
(z \triangleleft c) \triangleleft (y \triangleleft c) &= (z \triangleleft y) \triangleleft c \\
&= x \triangleleft c
\end{aligned}
$$
이고, $y \triangleleft c = b$, $x \triangleleft c = a$이므로 $(z \triangleleft c) \triangleleft b = a$이다. 따라서 $z \triangleleft c = a \triangleleft^{-} b$이고 $z = (a \triangleleft^{-} b) \triangleleft^{-} c$이다. 곧
$$
\begin{aligned}
&(a \triangleleft^{-} b) \triangleleft^{-} c \\
&\quad = (a \triangleleft^{-} c) \triangleleft^{-} (b \triangleleft^{-} c)
\end{aligned}
$$
이다.

**(2)** 자명한 퀀들에서 $a \triangleleft a = a$이고, $x$를 $x \triangleleft b = x$로 보내는 함수는 항등함수이며, (자기 분배)의 양변은 모두 $a$이다. 원소가 하나인 집합 위의 이항연산은 이 꼴 하나뿐이다.

**(5)** 모든 $a \in M$에서 $ta + (1 - t)a = a$이므로 (제자리)가 성립한다. $x$를 $tx + (1 - t)b$로 보내는 함수와 $y$를 $t^{-1}y + (1 - t^{-1})b$로 보내는 함수를 이어서 하면
$$
\begin{aligned}
&t^{-1}\bigl(tx + (1 - t)b\bigr) + (1 - t^{-1})b \\
&\quad = x + (t^{-1} - 1 + 1 - t^{-1})b = x
\end{aligned}
$$
이고, 반대 차례로 하면
$$
\begin{aligned}
&t\bigl(t^{-1}y + (1 - t^{-1})b\bigr) + (1 - t)b \\
&\quad = y + (t - 1 + 1 - t)b = y
\end{aligned}
$$
이다. 따라서 두 함수는 서로 역이고 (되돌림)과 역연산의 식이 성립한다. (자기 분배)의 왼쪽은
$$
\begin{aligned}
&t\bigl(ta + (1 - t)b\bigr) + (1 - t)c \\
&\quad = t^2a + t(1 - t)b + (1 - t)c
\end{aligned}
$$
이고, 오른쪽은
$$
\begin{aligned}
&t\bigl(ta + (1 - t)c\bigr) \\
&\quad + (1 - t)\bigl(tb + (1 - t)c\bigr) \\
&= t^2a + t(1 - t)b \\
&\quad + (1 - t)(t + 1 - t)c
\end{aligned}
$$
이다. 두 식은 같다. $t = 1$이면 $a \triangleleft b = a$이다. $t = -1$이면 $-1$은 자기 자신이 역원인 가역원이고 $a \triangleleft b = -a + 2b$이며, $R$의 원소 $1 - (-1) = 1 + 1$을 $b$에 곱한 것은 $b + b$이다. 아벨군은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 2에 의해 $\mathbb{Z}$-가군이므로 마지막 문장이 나온다.

**(3)** (5)에서 $R = \mathbb{Z}$, $t = -1$로 두면 $\operatorname{Di}(A)$는 퀀들이다. $t^{-1} = -1 = t$이므로 $\triangleleft^{-}$와 $\triangleleft$가 같다. 모든 $a$에서 $2a = 0$이면 $2b - a = -a = a$이므로 자명한 퀀들이다. 거꾸로 자명한 퀀들이면 $a \in A$에 대하여 $0 \triangleleft a = 2a - 0 = 2a$가 $0$이다. $\mathbb{Z}_n$에서 $2[1] = [2] = [0]$인 것은 $n$이 $2$의 약수일 때, 곧 $n = 1$이거나 $n = 2$일 때이고, 이 두 경우에는 모든 $a$에서 $2[a] = [2a] = [0]$이다.

**(4)** $a^{-1}aa = a$이므로 (제자리)가 성립한다. $b(b^{-1}xb)b^{-1} = x$이고 $b^{-1}(bxb^{-1})b = x$이므로 (되돌림)과 역연산의 식이 성립한다. (자기 분배)의 오른쪽은
$$
\begin{aligned}
&(c^{-1}bc)^{-1}(c^{-1}ac)(c^{-1}bc) \\
&\quad = c^{-1}b^{-1}c\,c^{-1}ac\,c^{-1}bc \\
&\quad = c^{-1}(b^{-1}ab)c
\end{aligned}
$$
이고, 이것이 왼쪽이다. $b^{-1}ab = a$인 것과 $ab = ba$인 것은 같으므로 마지막 문장이 나온다.

**(6)** $H$가 두 연산에 대하여 닫혀 있으면 $b \in H$에 대하여 $x$를 $x \triangleleft b$로 보내는 함수와 $x$를 $x \triangleleft^{-} b$로 보내는 함수는 $H$에서 $H$로의 함수이고 서로 역이므로 (되돌림)이 성립한다. (제자리)와 (자기 분배)는 $Q$에서 성립하므로 $H$에서도 성립한다. $H$가 유한집합이고 $\triangleleft$에 대하여 닫혀 있다고 하자. $b \in H$이면 $x$를 $x \triangleleft b$로 보내는 함수 $H \to H$는 단사이다. 그 상을 $H'$이라 하면 $H$에서 $H'$으로의 단사가 있으므로 [[subset-of-finite-set|유한집합의 부분집합]]의 3에 의해 $H' = H$이고, 이 함수는 전사이다. 따라서 $a \in H$이면 $x \triangleleft b = a$인 $x$가 $H$에 있고, 그것이 $a \triangleleft^{-} b$이다.

**(7)** (i) $x = a \triangleleft^{-} b$라 하면 $x \triangleleft b = a$이므로 $h(x) \triangleleft' h(b) = h(a)$이다. 따라서 $h(x) = h(a) \triangleleft'^{-} h(b)$이다.

(ii) 항등함수는 정의에서 바로 나온다. $h$와 $g$가 준동형이고 [[function-composition|합성]] $g \circ h$가 정해지면 $g(h(a \triangleleft b)) = g(h(a) \triangleleft' h(b)) = g(h(a)) \triangleleft'' g(h(b))$이다. 모든 값이 $q$인 함수에서는 (제자리)에 의해 $q = q \triangleleft' q$이다.

(iii) $\varphi(b^{-1}ab) = \varphi(b)^{-1}\varphi(a)\varphi(b)$이다. 아벨군에서는 $\varphi(2b - a) = 2\varphi(b) - \varphi(a)$이다.

(iv) $\varphi(ta + (1 - t)b) = t\varphi(a) + (1 - t)\varphi(b)$이다.
:::

## 예시와 반례

:::example[이면체 퀀들 Di(ℤ₃)의 표]
$\mathbb{Z}_3$에서 $a \triangleleft b = 2b - a$입니다. 가로줄이 $a$, 세로줄이 $b$입니다.

| $a \triangleleft b$ | $b = [0]$ | $b = [1]$ | $b = [2]$ |
|---|---|---|---|
| $a = [0]$ | $[0]$ | $[2]$ | $[1]$ |
| $a = [1]$ | $[2]$ | $[1]$ | $[0]$ |
| $a = [2]$ | $[1]$ | $[0]$ | $[2]$ |

$a \ne b$이면 $a \triangleleft b$는 남은 셋째 원소입니다. 세로줄마다 세 원소가 한 번씩 나오는 것이 (되돌림)이고, 대각선이 그대로인 것이 (제자리)입니다.
:::

:::example[원소가 셋인 다른 퀀들]
$Q = \{x, y, z\}$에서 $x \triangleleft z = y$, $y \triangleleft z = x$로 두고, 나머지 모든 경우에는 $a \triangleleft b = a$로 둡시다. 곧 $z$만 $x$와 $y$를 맞바꿉니다. (제자리)와 (되돌림)은 바로 보입니다. $c$로 셈하는 함수를 $r_c$라 하면 $r_x$와 $r_y$는 항등함수이고 $r_z$는 $x$와 $y$를 맞바꾸는 함수입니다. (자기 분배)는 $r_c(r_b(a)) = r_{r_c(b)}(r_c(a))$라는 말입니다. $c$가 $x$나 $y$이면 양변이 $r_b(a)$입니다. $c = z$이고 $b = z$이면 $r_z(z) = z$이므로 양변이 $r_z(r_z(a))$입니다. $c = z$이고 $b$가 $x$나 $y$이면 $r_b$와 $r_{r_z(b)}$가 모두 항등함수이므로 양변이 $r_z(a)$입니다. 따라서 퀀들입니다. $x \triangleleft z = y$이므로 자명한 퀀들이 아니고, $x \triangleleft y = x$이므로 $\operatorname{Di}(\mathbb{Z}_3)$과도 다릅니다.
:::

:::example[대칭군의 호환]
[[group|군]] $S_3$의 켤레 퀀들 $\operatorname{Conj}(S_3)$에서 호환 셋의 집합 $H = \{(1\ 2), (1\ 3), (2\ 3)\}$을 봅시다. 호환의 켤레는 호환이므로 $H$는 (6)의 조건을 만족하는 유한한 부분집합이고 퀀들입니다. $a \ne b$이면 $b^{-1}ab$는 남은 셋째 호환입니다. 예를 들어 $(1\ 3)^{-1}(1\ 2)(1\ 3) = (2\ 3)$입니다. 이름만 바꾸면 위의 $\operatorname{Di}(\mathbb{Z}_3)$의 표와 같습니다.
:::

:::counterexample[자기 분배가 깨지는 규칙]
$\mathbb{Z}_3$에서 $a \triangleleft b = a$이되 $[0] \triangleleft [1] = [2]$, $[2] \triangleleft [1] = [0]$으로 두고, 또 $[0] \triangleleft [2] = [1]$, $[1] \triangleleft [2] = [0]$으로 두고, $[0]$으로는 아무것도 바꾸지 않습니다. (제자리)와 (되돌림)은 성립합니다. 그런데 $([1] \triangleleft [0]) \triangleleft [2] = [1] \triangleleft [2] = [0]$이고 $([1] \triangleleft [2]) \triangleleft ([0] \triangleleft [2]) = [0] \triangleleft [1] = [2]$이므로 (자기 분배)가 깨집니다.
:::

:::counterexample[보통의 덧셈과 곱셈은 퀀들이 아니다]
$\mathbb{Z}$의 덧셈에서는 $1 + 1 = 2$이므로 (제자리)가 깨집니다. 곱셈에서는 $2 \cdot 2 = 4$로 (제자리)가 깨지고, $b = 0$이면 모든 $x$가 $0$으로 가므로 (되돌림)도 깨집니다.
:::

## 확인 질문

:::check[퀀들인지 알아보기]
$\mathbb{Z}_5$에서 $a \triangleleft b = 2a - b$로 두면 퀀들인가요? 역연산은 무엇인가요?

**답.** 퀀들입니다. $2a - b = 2a + (1 - 2)b$이고 $2$는 $\mathbb{Z}_5$에서 $[3]$을 역원으로 갖는 가역원이므로 (5)에서 $t = [2]$인 $\operatorname{Alex}_{[2]}(\mathbb{Z}_5)$입니다. 역연산은 $t^{-1}a + (1 - t^{-1})b = 3a - 2b$입니다. $\mathbb{Z}_4$에서는 $[2]$가 가역원이 아니어서 같은 식이 (되돌림)을 만족하지 않습니다. $[0]$과 $[2]$가 $2a - b$에서 같은 원소로 가기 때문입니다.
:::

:::check[아벨군의 켤레 퀀들]
아벨군 $A$에는 두 퀀들 $\operatorname{Conj}(A)$와 $\operatorname{Di}(A)$가 있습니다. $A = \mathbb{Z}_3$에서 둘은 같은 퀀들인가요?

**답.** 아닙니다. (4)에 의해 $\operatorname{Conj}(\mathbb{Z}_3)$은 자명한 퀀들이고, (3)에 의해 $\operatorname{Di}(\mathbb{Z}_3)$은 자명한 퀀들이 아닙니다. 같은 집합에 다른 연산을 준 것입니다.
:::

:::check[결합법칙]
$\operatorname{Di}(\mathbb{Z}_3)$에서 $([0] \triangleleft [1]) \triangleleft [2]$와 $[0] \triangleleft ([1] \triangleleft [2])$를 셈해 보세요.

**답.** 앞의 것은 $[2] \triangleleft [2] = [2]$이고 뒤의 것은 $[0] \triangleleft [0] = [0]$입니다. 결합법칙이 성립하지 않으므로 퀀들에서는 괄호를 생략하지 않습니다.
:::
