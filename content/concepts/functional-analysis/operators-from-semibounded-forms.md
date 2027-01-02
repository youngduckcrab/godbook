---
title: 아래로 유계인 형식이 정하는 작용소
title_en: Operators from Semibounded Forms
aliases: [형식이 정하는 자기수반작용소, 프리드리히스 확장, 형식의 정의역, 에너지 형식의 작용소, operator associated with a form, Friedrichs extension, form domain, semibounded form]
kind: theorem
field: functional-analysis
msc: ["47A07", "47B25", "35J10"]
level: grad
summary: 아래로 유계이고 완비인 대칭 형식은 정의역이 정해진 자기수반작용소를 정확히 하나 정한다. 아래로 유계인 대칭작용소는 이 방법으로 자기수반인 확장을 갖고, 스펙트럼의 가장 작은 값은 형식의 몫의 하한이다. 경계 조건이 있는 영역, 아래로 유계인 퍼텐셜, 한 점에 모인 퍼텐셜에 쓴다.
requires: [unbounded-self-adjoint-operators, hilbert-space, bounded-linear-operator, riesz-representation-in-hilbert-space, lax-milgram-theorem, completion-of-an-inner-product-space, extension-from-a-dense-subspace, orthogonal-decomposition-of-a-hilbert-space, complex-l2-and-sobolev-spaces, multiplication-by-unbounded-functions-in-l2, sobolev-spaces-on-rn-by-fourier, ladyzhenskaya-and-sobolev-inequalities, dirichlet-wirtinger-inequality]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "19장, 형식에서 작용소로 가는 절과 정리 19.1, 명제 19.2, pp. 113–117; 8장, pp. 48–50"
    checked: original
    note: "출처는 형식과 콤팩트한 포함에서 작용소를 만든다. 이 항목은 콤팩트를 쓰지 않으며, 진술의 꼴과 증명은 이 사이트에서 썼다. 유계인 영역의 디리클레 조건은 명제 19.2 에 있고, 8장은 무한히 커지는 퍼텐셜에 대하여 (5)의 (ii)와 같은 꼴의 형식의 정의역을 쓴다."
  - ref: simon-kato-work-on-quantum-mechanics
    loc: "Section 10, 정리 10.5–10.8, 예 10.7, 10.9, pp. 90–94"
    checked: original
    note: "닫힌 이차형식마다 자기수반작용소가 하나 있다는 표현 정리를 적고 증명은 다른 책으로 미룬다. 정리 10.6 은 (1)에, 예 10.7 의 프리드리히스 확장은 (3)에, 점 퍼텐셜의 예 10.9 는 (5)의 (iii)에 해당한다. p.94 는 구간에서 디리클레 조건과 노이만 조건을 주는 두 형식을 견주며, 예시 '구간에서 보는 두 작용소'와 겹친다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H$는 스칼라가 $\mathbb{C}$인 [[hilbert-space|힐베르트 공간]]이고, 작용소, 확장, 스펙트럼과 $A \ge m$의 뜻은 [[unbounded-self-adjoint-operators|유계가 아닌 자기수반작용소]]의 것이다. [[lax-milgram-theorem|반쌍선형 형식]]은 첫째 자리에 대하여 선형, 둘째 자리에 대하여 켤레선형이다.

**가정 (형식).** $X$는 스칼라가 $\mathbb{C}$인 힐베르트 공간, $\iota : X \to H$는 단사인 [[bounded-linear-operator|유계 작용소]]이고 $\iota(X)$는 $H$에서 조밀하다. $a : X \times X \to \mathbb{C}$는 유계인 반쌍선형 형식이고 모든 $v, u \in X$에서 $a(v, u) = \overline{a(u, v)}$이며, 실수 $c_0$과 $c_1 > 0$이 모든 $u \in X$에서
$$
a(u, u) + c_0\lVert \iota u \rVert^2 \ge c_1\lVert u \rVert_X^2
$$
을 만족한다. $\iota$로 $X$를 $H$의 부분공간으로 보고, $u \in X$와 $\iota u$를 같은 기호로 쓴다. $X$를 **형식의 정의역**이라 한다.

다음이 성립한다.

1. (**작용소**) $u \in X$ 가운데 모든 $v \in X$에서 $a(v, u) = \langle v, h \rangle$인 $h \in H$가 있는 것 전체를 $D(A)$로 쓴다. 그런 $h$는 하나뿐이고, $Au = h$로 둔다. $A$는 $H$의 자기수반작용소이고 $A \ge -c_0$이다. $D(A)$는 $X$의 노름으로 $X$에서 조밀하고, 모든 $u \in D(A)$에서 $a(u, u) = \langle Au, u \rangle$이다.
2. (형식은 작용소로 정해진다) $(X', \iota', a')$도 위의 가정을 만족하고 (1)의 작용소가 같은 $A$이면, $\iota(X) = \iota'(X')$이고 $H$의 같은 원소를 주는 $u, v$에서 $a(v, u) = a'(v, u)$이다.
3. (**프리드리히스 확장**, Friedrichs extension) $S$가 정의역이 $D$인 $H$의 대칭작용소이고 실수 $c_0$이 모든 $x \in D$에서 $\langle Sx, x \rangle \ge -c_0\lVert x \rVert^2$을 만족한다고 하자. $D$에 내적 $\langle x, y \rangle_S = \langle Sx, y \rangle + (1 + c_0)\langle x, y \rangle$를 준 것의 [[completion-of-an-inner-product-space|완비화]] $(X, J)$에서 $H$로 가는 유계 작용소 $\iota$로서 모든 $x \in D$에서 $\iota Jx = x$인 것이 정확히 하나 있고, $\iota$는 단사이다. $a(v, u) = \langle v, u \rangle_X - (1 + c_0)\langle \iota v, \iota u \rangle$는 위의 가정을 만족하고, (1)의 작용소 $A$는 $S$의 확장이며 $A \ge -c_0$이다.
4. (**스펙트럼의 가장 작은 값**) $H \ne \{0_H\}$이면 $\operatorname{Sp}(A)$에 가장 작은 원소가 있고
   $$
   \begin{aligned}
   &\min\operatorname{Sp}(A) \\
   &\quad = \inf\Bigl\{\frac{a(u, u)}{\lVert u \rVert^2} : \\
   &\qquad\quad u \in X,\ u \ne 0\Bigr\}
   \end{aligned}
   $$
   이다.
5. (예) $\Omega$는 $\mathbb{R}^n$의 열린집합이고 $\langle \mathsf{D}v, \mathsf{D}u \rangle = \sum_{j=1}^{n}\langle \mathsf{D}_jv, \mathsf{D}_ju \rangle$이다.
   - (i) (경계가 있는 영역) $V : \Omega \to \mathbb{R}$가 유계이고 상자마다 적분가능하며 $|V| \le \beta$라 하자. $X = \mathbf{H}^1_0(\Omega; \mathbb{C})$ 또는 $X = \mathbf{H}^1(\Omega; \mathbb{C})$에서
     $$
     \begin{aligned}
     a(v, u) &= \tfrac{1}{2}\langle \mathsf{D}v, \mathsf{D}u \rangle \\
     &\quad + \langle \mathsf{M}_Vv, u \rangle
     \end{aligned}
     $$
     는 $c_0 = \beta + \frac{1}{2}$, $c_1 = \frac{1}{2}$로 가정을 만족한다. 두 작용소를 각각 $-\frac{1}{2}\operatorname{lap} + V$의 **디리클레 작용소**, **노이만 작용소**라 한다. $\varphi \in C_c^\infty(\Omega; \mathbb{C})$이면 $J_\Omega\varphi$는 두 정의역에 모두 들고 그 상은 $J_\Omega(-\frac{1}{2}\operatorname{lap}\varphi + V\varphi)$이다.
   - (ii) (아래로 유계인 퍼텐셜) $V : \Omega \to [0, \infty)$가 상자마다 적분가능하다고 하자. $X$는 $\sqrt{V}u$가 $\mathbf{L}^2$에 있는 $u \in \mathbf{H}^1_0(\Omega; \mathbb{C})$ 전체이고
     $$
     \begin{aligned}
     \langle v, u \rangle_X &= \langle v, u \rangle + \langle \mathsf{D}v, \mathsf{D}u \rangle \\
     &\quad + \langle \sqrt{V}v, \sqrt{V}u \rangle
     \end{aligned}
     $$
     라 하면 $X$는 힐베르트 공간이고, $a(v, u) = \frac{1}{2}\langle \mathsf{D}v, \mathsf{D}u \rangle + \langle \sqrt{V}v, \sqrt{V}u \rangle$는 $c_0 = c_1 = \frac{1}{2}$로 가정을 만족한다. (1)의 $A$는 $A \ge 0$이고 $J_\Omega\varphi$($\varphi \in C_c^\infty(\Omega; \mathbb{C})$)에서 $J_\Omega(-\frac{1}{2}\operatorname{lap}\varphi + V\varphi)$를 값으로 갖는다.
   - (iii) (한 점에 모인 퍼텐셜) $g$가 실수이고 $X = \mathbf{H}^1(\mathbb{R}; \mathbb{C})$라 하자. $u \in X$가 주는 연속함수를 $f_u$라 하면
     $$
     \begin{aligned}
     a(v, u) &= \tfrac{1}{2}\langle \mathsf{D}v, \mathsf{D}u \rangle \\
     &\quad - g\,f_v(0)\overline{f_u(0)}
     \end{aligned}
     $$
     는 $c_0 = g^2 + \frac{1}{4}$, $c_1 = \frac{1}{4}$로 가정을 만족한다.
:::

:::english
$H$ is a Hilbert space with scalar field $\mathbb{C}$; operators, extensions, the spectrum and $A \ge m$ are as in the entry on unbounded self-adjoint operators. A sesquilinear form is linear in the first slot and conjugate linear in the second.

**Assumption (form).** $X$ is a Hilbert space with scalar field $\mathbb{C}$, $\iota : X \to H$ is an injective bounded operator and $\iota(X)$ is dense in $H$. $a : X \times X \to \mathbb{C}$ is a bounded sesquilinear form with $a(v, u) = \overline{a(u, v)}$ for all $v, u \in X$, and real numbers $c_0$ and $c_1 > 0$ satisfy
$$
a(u, u) + c_0\lVert \iota u \rVert^2 \ge c_1\lVert u \rVert_X^2
$$
for all $u \in X$. We regard $X$ as a subspace of $H$ through $\iota$ and write $u$ for $\iota u$. $X$ is the **form domain**.

The following hold.

1. (**The operator**) Let $D(A)$ be the set of all $u \in X$ for which there is $h \in H$ with $a(v, u) = \langle v, h \rangle$ for all $v \in X$. Such $h$ is unique; put $Au = h$. $A$ is a self-adjoint operator in $H$ and $A \ge -c_0$. $D(A)$ is dense in $X$ in the norm of $X$, and $a(u, u) = \langle Au, u \rangle$ for all $u \in D(A)$.
2. (The operator determines the form) If $(X', \iota', a')$ also satisfies the assumption and its operator in (1) is the same $A$, then $\iota(X) = \iota'(X')$, and $a(v, u) = a'(v, u)$ for $u, v$ that give the same elements of $H$.
3. (**Friedrichs extension**) Let $S$ be a symmetric operator in $H$ with domain $D$ and let a real $c_0$ satisfy $\langle Sx, x \rangle \ge -c_0\lVert x \rVert^2$ for all $x \in D$. Give $D$ the inner product $\langle x, y \rangle_S = \langle Sx, y \rangle + (1 + c_0)\langle x, y \rangle$ and let $(X, J)$ be its completion. There is exactly one bounded operator $\iota : X \to H$ with $\iota Jx = x$ for all $x \in D$, and $\iota$ is injective. The form $a(v, u) = \langle v, u \rangle_X - (1 + c_0)\langle \iota v, \iota u \rangle$ satisfies the assumption, and the operator $A$ of (1) is an extension of $S$ with $A \ge -c_0$.
4. (**The bottom of the spectrum**) If $H \ne \{0_H\}$, then $\operatorname{Sp}(A)$ has a least element and
   $$
   \begin{aligned}
   &\min\operatorname{Sp}(A) \\
   &\quad = \inf\Bigl\{\frac{a(u, u)}{\lVert u \rVert^2} : \\
   &\qquad\quad u \in X,\ u \ne 0\Bigr\} .
   \end{aligned}
   $$
5. (Examples) $\Omega$ is an open subset of $\mathbb{R}^n$ and $\langle \mathsf{D}v, \mathsf{D}u \rangle = \sum_{j=1}^{n}\langle \mathsf{D}_jv, \mathsf{D}_ju \rangle$.
   - (i) (Domains with a boundary) Let $V : \Omega \to \mathbb{R}$ be bounded and integrable on every box, $|V| \le \beta$. On $X = \mathbf{H}^1_0(\Omega; \mathbb{C})$ or $X = \mathbf{H}^1(\Omega; \mathbb{C})$,
     $$
     \begin{aligned}
     a(v, u) &= \tfrac{1}{2}\langle \mathsf{D}v, \mathsf{D}u \rangle \\
     &\quad + \langle \mathsf{M}_Vv, u \rangle
     \end{aligned}
     $$
     satisfies the assumption with $c_0 = \beta + \frac{1}{2}$, $c_1 = \frac{1}{2}$. The two operators are the **Dirichlet operator** and the **Neumann operator** of $-\frac{1}{2}\operatorname{lap} + V$. If $\varphi \in C_c^\infty(\Omega; \mathbb{C})$, then $J_\Omega\varphi$ is in both domains and its image is $J_\Omega(-\frac{1}{2}\operatorname{lap}\varphi + V\varphi)$.
   - (ii) (Potentials bounded below) Let $V : \Omega \to [0, \infty)$ be integrable on every box. Let $X$ be the set of all $u \in \mathbf{H}^1_0(\Omega; \mathbb{C})$ such that $\sqrt{V}u$ is in $\mathbf{L}^2$, with
     $$
     \begin{aligned}
     \langle v, u \rangle_X &= \langle v, u \rangle + \langle \mathsf{D}v, \mathsf{D}u \rangle \\
     &\quad + \langle \sqrt{V}v, \sqrt{V}u \rangle .
     \end{aligned}
     $$
     Then $X$ is a Hilbert space, and $a(v, u) = \frac{1}{2}\langle \mathsf{D}v, \mathsf{D}u \rangle + \langle \sqrt{V}v, \sqrt{V}u \rangle$ satisfies the assumption with $c_0 = c_1 = \frac{1}{2}$. The operator $A$ of (1) satisfies $A \ge 0$, and at $J_\Omega\varphi$ ($\varphi \in C_c^\infty(\Omega; \mathbb{C})$) its value is $J_\Omega(-\frac{1}{2}\operatorname{lap}\varphi + V\varphi)$.
   - (iii) (A potential concentrated at a point) Let $g$ be real and $X = \mathbf{H}^1(\mathbb{R}; \mathbb{C})$. If $f_u$ is the continuous function given by $u \in X$, then
     $$
     \begin{aligned}
     a(v, u) &= \tfrac{1}{2}\langle \mathsf{D}v, \mathsf{D}u \rangle \\
     &\quad - g\,f_v(0)\overline{f_u(0)}
     \end{aligned}
     $$
     satisfies the assumption with $c_0 = g^2 + \frac{1}{4}$, $c_1 = \frac{1}{4}$.
:::

## 직관

자기수반인지를 직접 확인하려면 모든 오른쪽에 대하여 방정식을 풀어야 합니다. 형식에서는 그 일을 리스 표현 정리가 대신합니다. 에너지 $a(u, u)$가 아래로 유계이고, 에너지가 유한한 상태의 공간 $X$가 완비이면 방정식 $Au + c_0u = h$의 해가 $X$의 내적으로 나타내는 벡터로 나오기 때문입니다.

정의역은 손으로 고르지 않습니다. 고르는 것은 $X$입니다. 디리클레 조건은 $X = \mathbf{H}^1_0$을 고르는 일이고, 조건을 아무것도 요구하지 않은 $X = \mathbf{H}^1$에서는 부분적분의 경계항이 사라져야 한다는 것에서 노이만 조건이 저절로 생깁니다. 그래서 같은 식 $-\frac{1}{2}\operatorname{lap} + V$에서 두 작용소가 나옵니다.

(3)은 아래로 유계인 대칭작용소에는 적어도 하나의 자기수반인 확장이 있다는 말입니다. 확장이 그것 하나뿐이라는 말은 아닙니다. 유계 구간의 시험함수에서 시작하면 프리드리히스 확장은 디리클레 작용소이고, 노이만 작용소도 같은 시험함수에서 같은 값을 갖습니다.

## 증명

:::idea
$\langle v, u \rangle_a = a(v, u) + c_0\langle v, u \rangle$는 $X$의 노름과 동치인 노름을 주는 내적이다. $h \in H$에 대하여 $v$를 $\langle v, h \rangle$로 보내는 범함수를 나타내는 벡터를 $Sh$라 하면 $S$는 $H$의 유계이고 단사인 자기수반작용소이고 $A = S^{-1} - c_0$이다.
:::

:::hint
$X$에서 $S(H)$와 직교하는 벡터 $x$는 모든 $h$에서 $\langle x, h \rangle = 0$을 만족한다.
:::

:::hint
(3)에서 $\iota u = 0$이면 $y \in D$에 대하여 $\langle u, Jy \rangle_X = \langle \iota u, (S + 1 + c_0)y \rangle$를 써라.
:::

:::proof
**(1).** $\langle v, u \rangle_a = a(v, u) + c_0\langle \iota v, \iota u \rangle$는 가정에 의해 $X$의 내적이고, 그 노름의 제곱은 $c_1\lVert u \rVert_X^2$ 이상이며 $(C + |c_0|\lVert \iota \rVert_{\mathrm{op}}^2)\lVert u \rVert_X^2$ 이하이다($C$는 $a$를 유계로 하는 상수). 따라서 $X$는 이 내적으로도 힐베르트 공간이다. $h \in H$이면 $v$를 $\langle \iota v, h \rangle$로 보내는 것은 $X$의 유계 범함수이므로 [[riesz-representation-in-hilbert-space|리스 표현 정리]]의 (2)에 의해 모든 $v \in X$에서 $\langle v, Th \rangle_a = \langle \iota v, h \rangle$인 $Th \in X$가 정확히 하나 있다. $T : H \to X$는 선형이고, $v = Th$를 넣으면 $\lVert Th \rVert_a^2 \le \lVert \iota Th \rVert\lVert h \rVert$이므로 유계이다. $S = \iota T \in \mathscr{L}(H)$라 하자. $\langle Sp, q \rangle = \langle Tp, Tq \rangle_a$이고 오른쪽은 $p$, $q$를 바꾸면 켤레가 되므로 $\langle Sp, q \rangle = \overline{\langle Sq, p \rangle} = \langle p, Sq \rangle$이고, $S$는 자기수반이다. $Sh = 0$이면 $Th = 0$이고 모든 $v$에서 $\langle \iota v, h \rangle = 0$이므로 조밀성에 의해 $h = 0$이다.

유계가 아닌 자기수반작용소의 (4)에 의해 $S^{-1}$은 $\operatorname{Ran}S$에서 자기수반이고, 실수배의 항등함수를 뺀 $S^{-1} - c_0$도 그렇다. $u \in X$가 모든 $v$에서 $a(v, u) = \langle v, h \rangle$를 만족하는 것은 모든 $v$에서 $\langle v, u \rangle_a = \langle v, h + c_0u \rangle$라는 것이고, 곧 $u = T(h + c_0u)$라는 것이다. 따라서 $D(A) = \operatorname{Ran}S$이고 $A = S^{-1} - c_0$이다. $h$가 하나뿐인 것은 $\iota(X)$가 조밀하기 때문이다. $v = u$를 넣으면 $a(u, u) = \langle u, Au \rangle$이고 $a(u, u)$는 실수이므로 $\langle Au, u \rangle$와 같으며, 이것은 $-c_0\lVert u \rVert^2$ 이상이다. 그 항목의 (5)의 (vi)에 의해 $A \ge -c_0$이다. $x \in X$가 $\langle \cdot, \cdot \rangle_a$로 $T(H)$와 직교하면 모든 $h$에서 $\langle \iota x, h \rangle = 0$이므로 $x = 0$이다. [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (5)에 의해 $T(H) = D(A)$는 $X$에서 조밀하다.

**(2).** $c$를 두 형식의 $c_0$ 가운데 작지 않은 것으로 잡으면 두 형식은 모두 $c$로 가정을 만족한다. $D(A)$에서 두 내적 $a + c\langle \cdot, \cdot \rangle$과 $a' + c\langle \cdot, \cdot \rangle$은 모두 $\langle v, (A + c)u \rangle$로 같다. 두 내적을 준 $X$, $X'$은 $D(A)$를 조밀한 부분공간으로 갖는 힐베르트 공간이므로, [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)와 (6)에 의해 $D(A)$의 항등함수는 내적을 보존하는 전단사 $W : X \to X'$으로 이어진다. $\iota'W$와 $\iota$는 $D(A)$에서 같은 연속 사상이므로 같다. 그래서 $\iota(X) = \iota'(X')$이고 형식도 같다.

**(3).** $\langle x, x \rangle_S \ge \lVert x \rVert^2$이므로 $\langle \cdot, \cdot \rangle_S$는 $D$의 내적이고, 포함사상 $D \to H$의 노름은 $1$ 이하이다. 내적공간의 완비화의 (3)에 의해 $\iota$가 정확히 하나 있다. $y \in D$를 고정하면 $x \in D$에서 $\langle Jx, Jy \rangle_X = \langle x, (S + 1 + c_0)y \rangle$이고, 양쪽은 $u = Jx \in X$의 연속함수로 넓혀지므로 모든 $u \in X$에서
$$
\langle u, Jy \rangle_X = \langle \iota u, (S + 1 + c_0)y \rangle
$$
이다. $\iota u = 0$이면 $u$는 조밀한 $J(D)$와 직교하므로 $u = 0$이다. $\iota(X) \supseteq D$는 조밀하다. $a$는 유계이고 $a(v, u) = \overline{a(u, v)}$이며 $a(u, u) + (1 + c_0)\lVert \iota u \rVert^2 = \lVert u \rVert_X^2$이므로 가정은 상수 $1 + c_0$과 $1$로 성립한다. 위의 식에서 $y \in D$이면 모든 $v \in X$에서 $a(v, Jy) = \langle \iota v, Sy \rangle$이므로 $y \in D(A)$이고 $Ay = Sy$이다. $J(D)$에서 $a(Jx, Jx) + c_0\lVert x \rVert^2 \ge 0$이므로 조밀성에 의해 $X$ 전체에서 그렇고, $D(A)$에서 $\langle Ax, x \rangle \ge -c_0\lVert x \rVert^2$이다.

**(4).** $\operatorname{Sp}(A)$는 공집합이 아니고 닫혀 있으며 (1)에 의해 아래로 유계이므로 가장 작은 원소 $m$이 있다. 오른쪽의 하한을 $m'$이라 하자. 유계가 아닌 자기수반작용소의 (5)의 (vi)에 의해 $D(A)$에서 $\langle Au, u \rangle \ge m\lVert u \rVert^2$이고, $D(A)$가 $X$에서 조밀하므로 $X$에서 $a(u, u) \ge m\lVert u \rVert^2$이다. 곧 $m' \ge m$이다. 거꾸로 $D(A)$에서 $\langle Au, u \rangle \ge m'\lVert u \rVert^2$이므로 같은 (vi)에 의해 $\operatorname{Sp}(A) \subseteq [m', \infty)$이고 $m \ge m'$이다.

**(5).** 세 경우 모두 $C_c^\infty$의 함수가 주는 원소가 $X$에 들고, [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (5)에 의해 $\mathbf{L}^2$에서 조밀하므로 $\iota(X)$는 조밀하다.

(i) $|\langle \mathsf{M}_Vu, u \rangle| \le \beta\lVert u \rVert^2$이므로
$$
\begin{aligned}
&a(u, u) + (\beta + \tfrac{1}{2})\lVert u \rVert^2 \\
&\quad \ge \tfrac{1}{2}\lVert \mathsf{D}u \rVert^2 + \tfrac{1}{2}\lVert u \rVert^2
\end{aligned}
$$
이다. $v \in X$이고 $\varphi \in C_c^\infty(\Omega; \mathbb{C})$이면 약한 도함수의 정의에 의해 $\langle \mathsf{D}_jv, J_\Omega\partial_j\varphi \rangle = -\langle v, J_\Omega\partial_j\partial_j\varphi \rangle$이므로 $a(v, J_\Omega\varphi) = \langle v, J_\Omega(-\frac{1}{2}\operatorname{lap}\varphi + V\varphi) \rangle$이다.

(ii) $\sqrt{V}$도 상자마다 적분가능하다. $X$의 코시 수열은 $\mathbf{H}^1_0(\Omega; \mathbb{C})$에서 수렴하고, [[multiplication-by-unbounded-functions-in-l2|곱하는 작용소]]의 (3)의 (ii)에 의해 극한 $u$에서 $\sqrt{V}u$가 $\mathbf{L}^2$에 있으며 $\sqrt{V}u_m \to \sqrt{V}u$이므로 $X$는 완비이다. 칸토어 완비도 같은 식으로 나온다. 곧 $u$를 $(u, \sqrt{V}u)$로 보내는 사상은 $X$를 힐베르트 공간 $\mathbf{H}^1_0(\Omega; \mathbb{C}) \times \mathbf{L}^2(\Omega; \mathbb{C})$의 닫힌 부분공간으로 보낸다. 부등식은 분명하고, $a(u, u) \ge 0$이므로 (4) 또는 (1)의 등식에서 $A \ge 0$이다. $\sqrt{V}J_\Omega\varphi = J_\Omega(\sqrt{V}\varphi)$이고, 곱하는 작용소의 정의에 의해 $\langle \sqrt{V}v, J_\Omega(\sqrt{V}\varphi) \rangle$는 $\langle v, J_\Omega(V\varphi) \rangle$이다. 이 정의는 $C_c(\Omega; \mathbb{C})$의 시험함수에 대한 것이지만, 안쪽 열린집합 위에서는 $\sqrt{V}$가 유계이므로 그 항목의 (1)의 (i)의 (다)에 의해 $\sqrt{V}\varphi$에도 쓸 수 있다.

(iii) $\varphi \in C_c^1(\mathbb{R}; \mathbb{C})$이면 [[ladyzhenskaya-and-sobolev-inequalities|라디젠스카야 부등식]]의 (1)에 의해 $|\varphi(0)|^2 \le \lVert J\varphi \rVert\,\lVert J\varphi' \rVert$이다. [[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 정한 소볼레프 공간]]의 (4)에 의해 $u$를 $f_u(0)$으로 보내는 것은 $X$의 유계 범함수이므로, 조밀성에 의해 모든 $u \in X$에서 $|f_u(0)|^2 \le \lVert u \rVert\lVert \mathsf{D}u \rVert$이다. $|g|\lVert u \rVert\lVert \mathsf{D}u \rVert \le \frac{1}{4}\lVert \mathsf{D}u \rVert^2 + g^2\lVert u \rVert^2$이므로 $a(u, u) + (g^2 + \frac{1}{4})\lVert u \rVert^2 \ge \frac{1}{4}(\lVert \mathsf{D}u \rVert^2 + \lVert u \rVert^2)$이다.
:::

## 예시와 반례

:::example[구간에서 보는 두 작용소]
$\Omega = (0, 1)$, $V = 0$이라 합시다. $u$가 $\cos\pi x$가 주는 원소이면 $v \in \mathbf{H}^1((0, 1); \mathbb{C})$에서 부분적분하여
$$
\begin{aligned}
&\tfrac{1}{2}\langle \mathsf{D}v, \mathsf{D}u \rangle \\
&\quad = \tfrac{1}{2}\bigl[-\pi f_v(x)\sin\pi x\bigr]_0^1 + \tfrac{\pi^2}{2}\langle v, u \rangle \\
&\quad = \tfrac{\pi^2}{2}\langle v, u \rangle
\end{aligned}
$$
입니다. 따라서 $u$는 노이만 작용소의 고유벡터이고 고윳값은 $\frac{\pi^2}{2}$입니다. 끝점에서 $0$이 아니므로 디리클레 작용소의 정의역에는 들지 않습니다.

(4)로 가장 작은 값을 읽으면 차이가 더 분명합니다. 노이만 작용소에서는 상수함수의 에너지가 $0$이므로 $\min\operatorname{Sp}(A) = 0$입니다. 디리클레 작용소에서는 $\sin\pi x$의 몫 $\frac{\pi^2}{2}$보다 작을 수 없습니다. [[dirichlet-wirtinger-inequality|끝값이 0인 함수의 비르팅거 부등식]]의 (1)에 의해 $v \in C_c^\infty(0, 1)$이면 $\int_0^1|v'|^2 \ge \pi^2\int_0^1|v|^2$이고, 이런 함수는 $\mathbf{H}^1_0$에서 조밀하기 때문입니다.
:::

:::example[노이만 정의역에 생기는 경계 조건]
$u$가 $[0, 1]$에서 두 번 연속미분가능한 함수 $f$가 주는 원소이고 노이만 작용소의 정의역에 든다고 합시다. 시험함수로 $v \in C_c^\infty(0, 1)$을 넣으면 $Au$는 $-\frac{1}{2}f''$이 주는 원소입니다. 그러면 모든 $v \in \mathbf{H}^1((0, 1); \mathbb{C})$에서 $f_v(1)\overline{f'(1)} - f_v(0)\overline{f'(0)} = 0$이어야 하므로 $f'(0) = f'(1) = 0$입니다. 형식의 정의역에는 이 조건을 적지 않았습니다.
:::

:::counterexample[아래로 유계가 아니면]
$H = \mathbf{L}^2(\mathbb{R}; \mathbb{C})$에서 $-i\mathsf{D}$는 $C_c^\infty$의 함수에서 대칭이지만, $\varphi$에 $e^{-i\eta x}$를 곱하면 $\langle -i\mathsf{D}u, u \rangle$가 $\eta\lVert u \rVert^2$만큼 줄어들므로 아래로 유계가 아닙니다. 이 작용소는 $\mathbf{H}^1(\mathbb{R}; \mathbb{C})$에서 자기수반이지만 이 항목의 방법으로는 얻지 못합니다. 형식의 방법은 에너지가 아래로 유계인 작용소에만 씁니다.
:::

## 확인 질문

:::check[$X$ 대신 $C_c^\infty(0, 1)$이 주는 원소 전체 $D$에서 $\frac{1}{2}\langle \mathsf{D}v, \mathsf{D}u \rangle$로 (1)처럼 정한 작용소는 자기수반인가?]
아닙니다. 그렇게 정한 작용소의 정의역은 $D$이고, 이것은 더 큰 디리클레 작용소의 제한입니다. 자기수반작용소에는 자신보다 큰 대칭인 확장이 없으므로 자기수반이 아닙니다. 증명에서 리스 표현 정리를 쓰려면 $X$가 완비여야 합니다.
:::

:::check[$V$에 상수 $E_0$을 더하면 (5)의 (i)의 작용소는 어떻게 바뀌는가?]
형식에 $E_0\langle v, u \rangle$가 더해지므로 정의역은 그대로이고 작용소는 $A + E_0$이 됩니다. 스펙트럼은 $E_0$만큼 옮겨집니다.
:::
