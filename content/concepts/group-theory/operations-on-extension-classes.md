---
title: "당긴 확대, 민 확대, 바에르 합"
title_en: "Pullbacks, Pushouts and Baer Sums of Extensions"
aliases: [당긴 확대, 민 확대, 바에르 합, 확대의 당기기와 밀기, pullback extension, pushout extension, Baer sum]
kind: theorem
field: group-theory
msc: ["20J06", "20E22"]
level: undergrad
summary: 확대 사이의 준동형이 있는지는 유도 사상으로 적은 류의 등식으로 정해진다. 몫군 쪽의 준동형을 따라 확대를 당기고 가군 쪽의 준동형을 따라 확대를 밀 수 있으며, 그 류는 유도 사상의 값이다. 류의 합은 두 확대의 바에르 합의 류이고, 부호를 바꾼 류는 핵의 포함에 부호를 붙인 확대의 류이다.
requires: [group, g-module, induced-maps-in-group-cohomology, extension-with-abelian-kernel, factor-set-of-an-extension, second-cohomology-classifies-extensions, external-direct-product, quotient-group, semidirect-product, homomorphism-kernel-and-image, homomorphism-through-a-quotient, cohomology-groups-of-a-group]
proof: full
sources:
  - ref: hatui-singla-projective-representations
    loc: "1.1절 1.1.1–1.1.3소절 p.6; 3.1절, Theorem 3.1.4 의 증명 p.15"
    checked: original
    note: "출처는 제한과 팽창을 코사이클의 식으로, 중심 확대의 전이(transgression) 사상을 χ(μ(x)μ(y)μ(xy)⁻¹) 의 류로 정의한다. (3)의 류는 부분군으로의 제한이고, (2)에서 Q′ → Q 가 몫군으로의 표준 준동형이면 류는 팽창이며, (4)에서 A 가 자명한 가군이고 u 가 지표이면 류는 전이 사상의 값이다. Theorem 3.1.4 의 증명은 계수의 포함 함수가 H² 에 유도하는 준동형을 쓰는데, 이것은 (4)의 u_* 의 특별한 경우이다."
  - ref: stacks-project-homology
    loc: "Extensions 절(Section 010I), homology.tex:1321–1374 (당기기와 밀기), 1376–1411 (합과 Lemma lemma-baer-sum)"
    checked: original
    note: "출처는 아벨 범주의 확대를 당기고 밀며, 두 확대의 직합을 합 사상을 따라 밀고 대각 사상을 따라 당긴 것을 두 확대의 합(Baer sum)으로 정하며, 이것이 Ext(B, A) 에 가환군의 연산을 준다는 보조정리를 증명 없이 적는다. (2), (4), (5)는 가운데가 아벨군이 아닐 수도 있는 군의 확대에서 같은 구성을 적은 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$Q$, $Q'$이 [[group|군]]이고 $A$가 [[g-module|Q-가군]]이라 하자. $\varphi^*A$는 G-가군의 것이고, $u_*$와 $\varphi^*$는 [[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 (5)와 (6)의 것이다. 가군에 의한 확대와 단면은 [[extension-with-abelian-kernel|아벨군을 핵으로 갖는 확대]]의 것이고, 확대의 류는 [[factor-set-of-an-extension|확대의 인자계]]의 (4)의 것이다. **아래에 주어지는 확대는 모두 단면을 갖는다고 하자.** 몫이 되는 군 $Q$, $Q'$이 유한군이면 이 가정은 저절로 성립한다. 직곱은 [[external-direct-product|두 군의 직곱]], 몫군은 [[quotient-group|몫군]], 반직곱은 [[semidirect-product|반직곱]]의 것이다. $(E, j, \pi)$가 $Q$의 $Q$-가군 $A$에 의한 확대라 하자. 다음이 성립한다.

1. (확대 사이의 준동형) $A'$이 $Q'$-가군이고 $(E', j', \pi')$이 $Q'$의 $Q'$-가군 $A'$에 의한 확대라 하자. $\varphi : Q \to Q'$이 군 준동형이고 $u : A \to \varphi^*A'$이 $Q$-준동형이면,
   $$
   \theta \circ j = j' \circ u, \quad \pi' \circ \theta = \varphi \circ \pi
   $$
   인 준동형 $\theta : E \to E'$이 있는 것은 정확히 $H^2(Q, \varphi^*A')$에서
   $$
   u_*[E] = \varphi^*[E']
   $$
   일 때이다.
2. (당긴 확대) $\varphi : Q' \to Q$가 군 준동형이라 하자. $E \times Q'$의 부분군
   $$
   \begin{aligned}
   &E \times_Q Q' = \{(x, q') \in E \times Q' : \\
   &\qquad \pi(x) = \varphi(q')\}
   \end{aligned}
   $$
   은 $a$를 $(j(a), e)$로, $(x, q')$을 $q'$으로 보내는 두 준동형으로 $Q'$의 $Q'$-가군 $\varphi^*A$에 의한 확대이다. 이것을 $(E, j, \pi)$를 $\varphi$를 따라 **당긴 확대**(pullback extension)라 한다. 이 확대는 단면을 갖고 그 류는 $\varphi^*[E]$이다.
3. (부분군으로 제한) $H$가 $Q$의 부분군이고 $\kappa : H \to Q$가 포함 함수라 하자. $\pi^{-1}(H) = \{x \in E : \pi(x) \in H\}$는 $j$와 $\pi$를 제한한 준동형으로 $H$의 $H$-가군 $A$에 의한 확대이다. 이 확대는 단면을 갖고 그 류는 $\kappa^*[E]$이다.
4. (민 확대) $B$가 $Q$-가군이고 $u : A \to B$가 $Q$-준동형이라 하자. $E$를 $\pi$를 거쳐 $B$에 작용시킨 반직곱 $\pi^*B \rtimes E$에서 $W = \{(-u(a), j(a)) : a \in A\}$는 정규부분군이다. 몫군 $(\pi^*B \rtimes E)/W$는 $b$를 $(b, e)W$로, $(b, x)W$를 $\pi(x)$로 보내는 두 준동형으로 $Q$의 $Q$-가군 $B$에 의한 확대이다. 이것을 $(E, j, \pi)$를 $u$를 따라 **민 확대**(pushout extension)라 한다. 이 확대는 단면을 갖고 그 류는 $u_*[E]$이다.
5. (바에르 합) $(E_1, j_1, \pi_1)$과 $(E_2, j_2, \pi_2)$가 $Q$의 $Q$-가군 $A$에 의한 확대라 하자. 군 $P = \{(x_1, x_2) \in E_1 \times E_2 : \pi_1(x_1) = \pi_2(x_2)\}$에서 $W = \{(j_1(a), j_2(-a)) : a \in A\}$는 정규부분군이다. 몫군 $P/W$는 $a$를 $(j_1(a), e)W$로, $(x_1, x_2)W$를 $\pi_1(x_1)$로 보내는 두 준동형으로 $Q$의 $Q$-가군 $A$에 의한 확대이다. 이것을 두 확대의 **바에르 합**(Baer sum)이라 한다. 이 확대는 단면을 갖고 그 류는 $[E_1] + [E_2]$이다.
6. (부호 바꾸기) $j^-(a) = j(-a)$로 정한 $(E, j^-, \pi)$는 $Q$의 $Q$-가군 $A$에 의한 확대이고 그 류는 $-[E, j, \pi]$이다.
:::

:::english
Let $Q$, $Q'$ be groups and let $A$ be a $Q$-module. $\varphi^*A$ is that of the entry on modules over a group, and $u_*$ and $\varphi^*$ are those of (5) and (6) of the entry on induced maps in group cohomology. Extensions by a module and sections are those of the entry on extensions with abelian kernel, and the class of an extension is that of (4) of the entry on factor sets. **All extensions given below are assumed to have sections.** This holds automatically if the quotient groups $Q$, $Q'$ are finite. Direct products, quotient groups and semidirect products are those of the respective entries. Let $(E, j, \pi)$ be an extension of $Q$ by the $Q$-module $A$. The following hold.

1. (Homomorphisms between extensions) Let $A'$ be a $Q'$-module and let $(E', j', \pi')$ be an extension of $Q'$ by the $Q'$-module $A'$. If $\varphi : Q \to Q'$ is a group homomorphism and $u : A \to \varphi^*A'$ is a $Q$-homomorphism, then a homomorphism $\theta : E \to E'$ with
   $$
   \theta \circ j = j' \circ u, \quad \pi' \circ \theta = \varphi \circ \pi
   $$
   exists exactly when
   $$
   u_*[E] = \varphi^*[E']
   $$
   in $H^2(Q, \varphi^*A')$.
2. (Pullback extensions) Let $\varphi : Q' \to Q$ be a group homomorphism. The subgroup
   $$
   \begin{aligned}
   &E \times_Q Q' = \{(x, q') \in E \times Q' : \\
   &\qquad \pi(x) = \varphi(q')\}
   \end{aligned}
   $$
   of $E \times Q'$, with the two homomorphisms sending $a$ to $(j(a), e)$ and $(x, q')$ to $q'$, is an extension of $Q'$ by the $Q'$-module $\varphi^*A$. It is called the **pullback extension** of $(E, j, \pi)$ along $\varphi$. It has a section, and its class is $\varphi^*[E]$.
3. (Restriction to a subgroup) Let $H$ be a subgroup of $Q$ and let $\kappa : H \to Q$ be the inclusion. With the restrictions of $j$ and $\pi$, the group $\pi^{-1}(H) = \{x \in E : \pi(x) \in H\}$ is an extension of $H$ by the $H$-module $A$. It has a section, and its class is $\kappa^*[E]$.
4. (Pushout extensions) Let $B$ be a $Q$-module and let $u : A \to B$ be a $Q$-homomorphism. In the semidirect product $\pi^*B \rtimes E$, where $E$ acts on $B$ through $\pi$, the set $W = \{(-u(a), j(a)) : a \in A\}$ is a normal subgroup. The quotient group $(\pi^*B \rtimes E)/W$, with the two homomorphisms sending $b$ to $(b, e)W$ and $(b, x)W$ to $\pi(x)$, is an extension of $Q$ by the $Q$-module $B$. It is called the **pushout extension** of $(E, j, \pi)$ along $u$. It has a section, and its class is $u_*[E]$.
5. (Baer sums) Let $(E_1, j_1, \pi_1)$ and $(E_2, j_2, \pi_2)$ be extensions of $Q$ by the $Q$-module $A$. In the group $P = \{(x_1, x_2) \in E_1 \times E_2 : \pi_1(x_1) = \pi_2(x_2)\}$ the set $W = \{(j_1(a), j_2(-a)) : a \in A\}$ is a normal subgroup. The quotient group $P/W$, with the two homomorphisms sending $a$ to $(j_1(a), e)W$ and $(x_1, x_2)W$ to $\pi_1(x_1)$, is an extension of $Q$ by the $Q$-module $A$. It is called the **Baer sum** of the two extensions. It has a section, and its class is $[E_1] + [E_2]$.
6. (Changing the sign) With $j^-(a) = j(-a)$, $(E, j^-, \pi)$ is an extension of $Q$ by the $Q$-module $A$, and its class is $-[E, j, \pi]$.
:::

## 직관

코호몰로지 군에는 덧셈이 있고, $Q$나 $A$를 바꾸면 유도 사상이 있습니다. 확대의 류가 그 안에 있으니, 덧셈과 유도 사상은 확대를 가지고 하는 어떤 일에 대응해야 합니다. 이 항목은 그 일을 하나씩 만들어 보입니다.

당긴 확대는 $Q$로 가는 길목에서 $Q'$의 원소와 만나는 짝만 모은 것입니다. 부분군 $H$로 제한하는 것은 $E$에서 $H$ 위에 있는 부분만 남기는 일입니다. 민 확대는 $A$의 자리에 $B$를 끼워 넣고, $A$의 원소 $a$가 $B$ 쪽에서 $u(a)$로 보이도록 둘을 붙인 것입니다. 바에르 합은 두 확대에서 $Q$의 값이 같은 짝을 모으고, 두 벌 들어 있는 $A$를 하나로 합친 것입니다. 네 경우 모두 처음 확대의 단면이 새 확대의 단면을 주고, 새 인자계가 눈에 보이는 식으로 나옵니다.

(1)은 확대 사이의 준동형이 있는지를 류의 등식으로 바꿉니다. $\varphi$와 $u$가 모두 항등함수이면 이것은 [[second-cohomology-classifies-extensions|2차 코호몰로지와 확대의 분류]]의 (1)입니다.

## 증명

:::idea
단면 $s$로 $E$의 원소를 $j(a)s(x)$로 적고 $\theta$가 $s(x)$를 보내는 곳을 $j'(h(x))s'(\varphi(x))$로 적으면, $\theta$가 준동형이라는 것이 $u \circ f_s$와 $\varphi$로 당긴 $f_{s'}$의 차가 $d^1h$라는 것이 된다. 나머지는 새 확대의 단면을 적고 인자계를 읽는 계산이다.
:::

:::hint
(4)에서 $W$가 정규인 것은 $(b, x)(-u(a), j(a))$와 $(-u(\pi(x)a), j(\pi(x)a))(b, x)$를 계산해 견준다.
:::

:::hint
(4)와 (5)에서 $j$와 $\pi$의 자리에 오는 준동형의 핵과 상을 따질 때는, 몫군에서 $(0, j(a))W = (u(a), e)W$, $(e, j_2(a))W = (j_1(a), e)W$라는 것을 쓴다.
:::

:::proof
아벨군을 핵으로 갖는 확대의 (1)의 등식 $x\,j(a)\,x^{-1} = j(\pi(x)a)$를 계속 쓴다. 확대가 정하는 작용이 주어진 작용인지 보려면, 그 항목의 (1)에 의해 $\pi$에 해당하는 준동형의 값이 $q$인 원소를 $q$마다 하나씩 잡아 등식을 확인하면 충분하다. 두 원소가 같은 값을 가지면 그것으로 만든 켤레가 핵 위에서 같기 때문이다. $s$를 $(E, j, \pi)$의 단면이라 하고 $f = f_s$로 쓰자.

**(1)** 아벨군을 핵으로 갖는 확대의 (4)의 (i)에 의해 $s(e) = e$이고 $s'(e) = e$인 $(E, j, \pi)$의 단면 $s$와 $(E', j', \pi')$의 단면 $s'$을 잡자. $f = f_s$, $f' = f_{s'}$이라 하고 $f'_\varphi(x, y) = f'(\varphi(x), \varphi(y))$로 쓰자. 군 코호몰로지의 유도 사상의 (5)와 (6)에 의해 $u_*[E] = [u \circ f]$이고 $\varphi^*[E'] = [f'_\varphi]$이다. $\varphi^*A'$에서 $x \in Q$의 작용은 $\varphi(x)$의 작용이다.

$\theta$가 있다고 하자. $\pi'(\theta(s(x))) = \varphi(x)$이므로 $\theta(s(x)) = j'(h(x))s'(\varphi(x))$인 $h(x) \in A'$이 하나씩 있다. $s(x)s(y) = j(f(x, y))s(xy)$의 양변에 $\theta$를 씌우자. 확대의 인자계의 (2)에 의해 왼쪽은
$$
\begin{aligned}
&j'\bigl(h(x) + \varphi(x)h(y) + f'_\varphi(x, y)\bigr) \\
&\quad \cdot s'(\varphi(xy))
\end{aligned}
$$
이고 오른쪽은 $j'\bigl(u(f(x, y)) + h(xy)\bigr)s'(\varphi(xy))$이다. 따라서
$$
\begin{aligned}
&u(f(x, y)) = f'_\varphi(x, y) \\
&\quad + \varphi(x)h(y) - h(xy) + h(x)
\end{aligned}
$$
이고, 이것은 $C^2(Q, \varphi^*A')$에서 $u \circ f = f'_\varphi + d^1h$라는 것이다. 곧 $u_*[E] = \varphi^*[E']$이다.

거꾸로 $u_*[E] = \varphi^*[E']$이면 $u \circ f = f'_\varphi + d^1h$인 $h : Q \to A'$이 있다. $f$와 $f'$은 정규화되어 있으므로 $(e, e)$에서의 값을 보면 $0 = h(e)$이다. 아벨군을 핵으로 갖는 확대의 (4)의 (ii)에 의해 $E$의 원소는 $j(a)s(x)$ 꼴로 한 가지로 적히므로
$$
\begin{aligned}
&\theta\bigl(j(a)s(x)\bigr) \\
&\quad = j'\bigl(u(a) + h(x)\bigr)s'(\varphi(x))
\end{aligned}
$$
로 함수 $\theta : E \to E'$을 정할 수 있다. $u(xb) = \varphi(x)u(b)$이므로
$$
\begin{aligned}
&\theta\bigl(j(a)s(x)\bigr)\,\theta\bigl(j(b)s(y)\bigr) \\
&\ = j'\bigl(u(a) + h(x) + u(xb) \\
&\qquad + \varphi(x)h(y) + f'_\varphi(x, y)\bigr) \\
&\qquad \cdot s'(\varphi(xy)) \\
&\ = j'\bigl(u(a + xb + f(x, y)) \\
&\qquad + h(xy)\bigr) \\
&\qquad \cdot s'(\varphi(xy)) \\
&\ = \theta\bigl(j(a + xb + f(x, y))s(xy)\bigr)
\end{aligned}
$$
이고, 마지막 것은 두 원소의 곱의 $\theta$에 의한 값이다. $h(e) = 0$이고 $s(e) = e$, $s'(e) = e$이므로 $\theta(j(a)) = j'(u(a))$이다. $\pi'(\theta(j(a)s(x))) = \varphi(x) = \varphi(\pi(j(a)s(x)))$이다.

**(2)** $P = E \times_Q Q'$은 두 준동형의 값이 같은 원소의 집합이므로 부분군이다. $\pi(j(a)) = e = \varphi(e)$이므로 $a$를 $(j(a), e)$로 보내는 함수는 $P$로 가는 단사인 준동형이다. $(x, q')$을 $q'$으로 보내는 준동형 $P \to Q'$의 핵은 $\pi(x) = e$인 $(x, e)$ 전체, 곧 $\{(j(a), e) : a \in A\}$이다. $s_P(q') = (s(\varphi(q')), q')$으로 두면 $s_P(q') \in P$이고 그 둘째 성분은 $q'$이므로, 이 준동형은 전사이고 $P$는 확대이며 $s_P$는 단면이다. $(x, q') \in P$이면
$$
\begin{aligned}
&(x, q')(j(a), e)(x, q')^{-1} \\
&\quad = (j(\pi(x)a), e) \\
&\quad = (j(\varphi(q')a), e)
\end{aligned}
$$
이므로 정하는 작용은 $\varphi^*A$의 작용이다. 끝으로
$$
\begin{aligned}
&s_P(q')s_P(r') \\
&\ = \bigl(j(f(\varphi(q'), \varphi(r'))),\ e\bigr)\,s_P(q'r')
\end{aligned}
$$
이므로 $s_P$의 인자계는 $(q', r')$을 $f(\varphi(q'), \varphi(r'))$으로 보내는 함수이고, 그 류는 $\varphi^*[E]$이다.

**(3)** $\pi^{-1}(H)$는 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (5)에 의해 부분군이고 $j(A) = \operatorname{Ker} \pi$를 포함한다. $\pi$를 제한한 준동형 $\pi^{-1}(H) \to H$는 $\pi$가 전사이므로 전사이고 핵은 $j(A)$이다. 켤레의 등식은 $E$에서의 것과 같으므로 정하는 작용은 $H$로 제한한 작용이다. $s$의 $H$로의 제한은 단면이고 그 인자계는 $f$의 $H \times H$로의 제한이며, 그 류는 $\kappa^*[E]$이다.

**(4)** G-가군의 (6)에 의해 $\pi^*B$는 $E$-가군이고, 반직곱 $G = \pi^*B \rtimes E$의 곱은 $(b, x)(b', x') = (b + \pi(x)b', xx')$이다. $\pi(j(a)) = e$이므로
$$
\begin{aligned}
&(-u(a), j(a))(-u(a'), j(a')) \\
&\quad = (-u(a + a'), j(a + a'))
\end{aligned}
$$
이다. 곧 $a$를 $(-u(a), j(a))$로 보내는 함수는 준동형이고 $W$는 그 상이므로 부분군이다. $(b, x) \in G$이고 $c = \pi(x)a$이면 $u(c) = \pi(x)u(a)$, $x\,j(a) = j(c)x$이므로
$$
\begin{aligned}
&(b, x)(-u(a), j(a)) \\
&\quad = (b - u(c),\ j(c)x) \\
&\quad = (-u(c), j(c))(b, x)
\end{aligned}
$$
이다. 따라서 $W$는 정규부분군이다.

$j_B(b) = (b, e)W$로 정한 $j_B : B \to G/W$는 준동형이다. $(b, e) \in W$이면 $j(a) = e$, $b = -u(a)$인 $a$가 있으므로 $a = 0$, $b = 0$이고 $j_B$는 단사이다. $(b, x)$를 $\pi(x)$로 보내는 준동형 $G \to Q$는 전사이고 $W$의 원소를 $e$로 보내므로, [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (1)에 의해 전사인 준동형 $\pi_B : G/W \to Q$, $\pi_B((b, x)W) = \pi(x)$가 있다. $\pi(x) = e$이면 $x = j(a)$인 $a$가 있고
$$
\begin{aligned}
&(b, j(a)) \\
&\quad = (b + u(a), e)(-u(a), j(a))
\end{aligned}
$$
이므로 $(b, x)W = j_B(b + u(a))$이다. 따라서 $\operatorname{Ker} \pi_B = j_B(B)$이다. $\pi_B((0, x)W) = \pi(x)$이고 $(0, x)(b, e)(0, x)^{-1} = (\pi(x)b, e)$이므로 정하는 작용은 주어진 작용이다.

$s_B(q) = (0, s(q))W$는 단면이다. 위의 등식에서 $b = 0$으로 두면 $(0, j(a))W = j_B(u(a))$이므로
$$
\begin{aligned}
s_B(q)s_B(r) &= \bigl(0, j(f(q, r))s(qr)\bigr)W \\
&= j_B\bigl(u(f(q, r))\bigr)\,s_B(qr)
\end{aligned}
$$
이다. 인자계는 $u \circ f$이고 그 류는 $u_*[E]$이다.

**(5)** $P$는 (2)와 같은 까닭으로 $E_1 \times E_2$의 부분군이다. $a$를 $(j_1(a), j_2(-a))$로 보내는 함수는 $P$로 가는 준동형이므로 그 상 $W$는 부분군이다. $(x_1, x_2) \in P$이고 $q = \pi_1(x_1) = \pi_2(x_2)$이면
$$
\begin{aligned}
&(x_1, x_2)(j_1(a), j_2(-a))(x_1, x_2)^{-1} \\
&\quad = (j_1(qa), j_2(-qa)) \in W
\end{aligned}
$$
이므로 $W$는 $P$의 정규부분군이다. $j_3(a) = (j_1(a), e)W$로 정한 $j_3 : A \to P/W$는 준동형이다. $(j_1(a), e) \in W$이면 $j_2(-c) = e$, $j_1(a) = j_1(c)$인 $c$가 있으므로 $c = 0$, $a = 0$이고 $j_3$은 단사이다. $(x_1, x_2)$를 $\pi_1(x_1)$로 보내는 준동형 $P \to Q$는 $W$의 원소를 $e$로 보내므로 준동형 $\pi_3 : P/W \to Q$를 준다. $s_1$, $s_2$가 두 확대의 단면이고 $f_1$, $f_2$가 그 인자계이면 $(s_1(q), s_2(q)) \in P$이므로 $\pi_3$은 전사이고 $s_3(q) = (s_1(q), s_2(q))W$는 단면이다. $\pi_1(x_1) = \pi_2(x_2) = e$이면 $x_1 = j_1(a)$, $x_2 = j_2(b)$이고
$$
\begin{aligned}
&(j_1(a), j_2(b)) \\
&\ = (j_1(a + b), e)(j_1(-b), j_2(b))
\end{aligned}
$$
이므로 $(x_1, x_2)W = j_3(a + b)$이다. 따라서 $\operatorname{Ker} \pi_3 = j_3(A)$이다. $(x_1, x_2)(j_1(a), e)(x_1, x_2)^{-1} = (j_1(qa), e)$이므로 정하는 작용은 주어진 작용이다. 끝으로 위의 등식에 의해
$$
\begin{aligned}
&s_3(q)s_3(r) \\
&\ = \bigl(j_1(f_1(q, r)), j_2(f_2(q, r))\bigr)W \\
&\qquad \cdot s_3(qr) \\
&\ = j_3\bigl(f_1(q, r) + f_2(q, r)\bigr)\,s_3(qr)
\end{aligned}
$$
이다. 인자계는 $f_1 + f_2$이고 그 류는 $[E_1] + [E_2]$이다.

**(6)** $A$가 아벨군이므로 $j^-$는 단사인 준동형이고 $j^-(A) = j(A)$이다. $x\,j^-(a)\,x^{-1} = j(\pi(x)(-a)) = j^-(\pi(x)a)$이므로 정하는 작용은 그대로이다. $s$는 $(E, j^-, \pi)$의 단면이기도 하고 $s(x)s(y) = j(f(x, y))s(xy) = j^-(-f(x, y))s(xy)$이므로 그 인자계는 $-f$이다.
:::

## 예시와 반례

:::example[원소가 넷인 순환군을 당기고 밀기]
$j([a]) = [2a]$, $\pi([x]) = [x]$인 확대 $1 \to \mathbb{Z}_2 \to \mathbb{Z}_4 \to \mathbb{Z}_2 \to 1$은 갈라지지 않습니다.

이것을 $\varphi = \pi : \mathbb{Z}_4 \to \mathbb{Z}_2$를 따라 당기면 가운데는 $\{(x, y) \in \mathbb{Z}_4 \times \mathbb{Z}_4 : \pi(x) = \pi(y)\}$이고, $y$를 $(y, y)$로 보내는 함수가 갈라짐입니다. 따라서 $\varphi^*[\mathbb{Z}_4] = 0$입니다.

이번에는 $u([a]) = [2a]$인 $u : \mathbb{Z}_2 \to \mathbb{Z}_4$를 따라 밀어 봅시다. 작용이 자명하므로 가운데는 $(\mathbb{Z}_4 \times \mathbb{Z}_4)/W$이고 $W = \{([0], [0]), ([2], [2])\}$입니다. $([1], [1])$의 $2$배는 $W$의 원소이므로, $\mathbb{Z}_2$의 $[1]$을 $([1], [1]) + W$로 보내는 준동형이 있고 이것이 갈라짐입니다. 따라서 $u_*[\mathbb{Z}_4] = 0$입니다. $0$이 아닌 류가 당기거나 밀면 $0$이 될 수 있습니다.
:::

:::example[자신과의 바에르 합]
같은 확대를 자신과 더하면 $P = \{(x, y) \in \mathbb{Z}_4 \times \mathbb{Z}_4 : \pi(x) = \pi(y)\}$이고 $W = \{([0], [0]), ([2], [2])\}$입니다. $([1], [1]) \in P$의 $2$배가 $W$의 원소이므로 $[1]$을 $([1], [1]) + W$로 보내는 갈라짐이 있습니다. 바에르 합의 류는 $0$입니다. $2 \cdot a = 0$인 군 $\mathbb{Z}_2$의 계수에서는 모든 류가 $2 \cdot \xi = 0$을 만족한다는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 (5)와 맞습니다.
:::

:::counterexample[가운데 군만으로는 바에르 합이 정해지지 않는다]
$j([a]) = [3a]$, $\pi([x]) = [x]$인 $\mathbb{Z}_3$의 $\mathbb{Z}_3$에 의한 확대 $(\mathbb{Z}_9, j, \pi)$의 류를 $\xi$라 합시다. $\mathbb{Z}_3$에서 $\mathbb{Z}_9$로 가는 준동형의 값은 $3$배가 $0$인 원소, 곧 $j(\mathbb{Z}_3)$의 원소이므로 갈라짐이 없고 $\xi \ne 0$입니다. (6)에 의해 $(\mathbb{Z}_9, j^-, \pi)$의 류는 $-\xi$입니다.

$\xi$와 $-\xi$의 바에르 합은 류가 $0$이므로 가운데 군이 $\mathbb{Z}_3 \times \mathbb{Z}_3$과 동형입니다. $\xi$와 $\xi$의 바에르 합은 류가 $2\xi$이고, $3 \cdot \xi = 0$이므로 $2\xi = -\xi$입니다. 따라서 가운데 군은 $\mathbb{Z}_9$와 동형입니다. 더한 두 확대의 가운데 군은 두 경우 모두 $\mathbb{Z}_9$와 $\mathbb{Z}_9$인데 합의 가운데 군은 다릅니다.
:::

## 확인 질문

:::check[$\varphi : Q' \to Q$의 값이 모두 $e$이면 당긴 확대는 무엇인가?]
가운데 군은 $\{(x, q') : \pi(x) = e\} = j(A) \times Q'$입니다. $q'$을 $(e, q')$으로 보내는 함수가 갈라짐이므로 류는 $0$입니다. $\varphi^*A$의 작용은 자명하고, 가운데 군은 직곱입니다.
:::

:::check[$u : A \to B$의 값이 모두 $0$이면 민 확대는 무엇인가?]
류가 $u_*[E] = 0$이므로 $B \rtimes Q$와 동치입니다. 직접 보아도 $W = \{(0, j(a)) : a \in A\}$이고, $(b, x)W$를 $(b, \pi(x))$로 보내는 함수가 $B \rtimes Q$로의 동치입니다.
:::
