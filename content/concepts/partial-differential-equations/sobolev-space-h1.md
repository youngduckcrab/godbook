---
title: 소볼레프 공간 𝐇¹(Ω)
title_en: The Sobolev Space H¹
aliases: [일차 소볼레프 공간, H¹ 공간, 유한 에너지 원소의 공간, Sobolev space, "W^{1,2}"]
kind: definition
field: partial-differential-equations
msc: ["46E35", "46C05"]
level: undergrad
summary: 일계 약한 도함수를 모두 갖는 𝐋² 의 원소의 공간에 도함수까지 재는 내적을 준다. 이 공간이 가분인 힐베르트 공간이라는 것을 보이고, 제한과 나누기에 관한 성질과 차원이 2 이상이면 점을 빼도 공간이 바뀌지 않는다는 것을 증명한다.
requires: [weak-derivative, weak-derivatives-of-classical-functions, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, mollification-in-l2, hilbert-space, bounded-linear-operator, separable-normed-space, cantor-complete-metric-space]
proof: full
sources:
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1 Preliminaries: Sobolev and Hölder spaces, (S1), (S3) (p.4)"
    checked: original
    note: "출처는 W^{1,p} 가 완비라는 것과 H¹ 이 이 내적으로 힐베르트 공간이라는 것을 증명 없이 적는다."
  - ref: dionne-partial-differential-equations
    loc: "The W^{k,p} spaces 절, 첫 정리 (sobolev.tex:52–58)와 증명 (sobolev.tex:60–146), Dense Subsets 절, 명제 sobVsubsetU (sobolev.tex:1173–1182)"
    checked: original
    note: "출처의 정리는 모든 차수에서 완비와 가분을 말한다. (1)은 k = 1, p = 2 인 경우이다. 원소를 그 도함수들과 나란히 적는 등거리 사상을 쓰는 것은 출처와 같고, 상이 닫혀 있다는 것은 시험함수마다의 일차식으로 보였다. 명제 sobVsubsetU 는 (2)의 (i)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 열린집합이다. $\mathbf{L}^2(\Omega)$, $J_\Omega f$, $\mathbf{L}^2(\Omega)^m$은 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathsf{D}_j u$와 $\mathsf{D}u$는 [[weak-derivative|약한 도함수]], $C_c^1(\Omega)$은 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이다. [[hilbert-space|힐베르트 공간]]의 스칼라는 실수이다.

**공간 $\mathbf{H}^1(\Omega)$.** 모든 $j \in \{1, \dots, n\}$에서 $\mathsf{D}_j u$가 있는 $u \in \mathbf{L}^2(\Omega)$ 전체의 집합을 $\mathbf{H}^1(\Omega)$로 쓰고 $\Omega$의 일차 **소볼레프 공간**(Sobolev space)이라 한다. $u, v \in \mathbf{H}^1(\Omega)$에 대하여
$$
\begin{gathered}
\langle u, v \rangle_{\mathbf{H}^1} = \langle u, v \rangle + \sum_{j=1}^{n} \langle \mathsf{D}_j u, \mathsf{D}_j v \rangle, \\
\lVert u \rVert_{\mathbf{H}^1}^2 = \lVert u \rVert^2 + \lVert \mathsf{D}u \rVert^2
\end{gathered}
$$
로 둔다. 굵은 글자 $\mathbf{H}$에 위첨자와 열린집합을 함께 적은 이 기호는 코호몰로지를 나타내지 않는다.

다음이 성립한다.

1. (힐베르트 공간) $\mathbf{H}^1(\Omega)$는 $\mathbf{L}^2(\Omega)$의 부분공간이고 $\langle \cdot, \cdot \rangle_{\mathbf{H}^1}$으로 가분인 힐베르트 공간이다. $u$를 $(u, \mathsf{D}_1 u, \dots, \mathsf{D}_n u)$로 보내는 사상은 내적을 보존하는 선형사상이고 그 상은 $\mathbf{L}^2(\Omega)^{n+1}$의 닫힌 부분공간이다. $\lVert u \rVert \le \lVert u \rVert_{\mathbf{H}^1}$이다.
2. (제한과 나누기)
   - (i) $V \subseteq \Omega$가 열린집합이고 $u \in \mathbf{H}^1(\Omega)$이면 $\operatorname{res}_V u \in \mathbf{H}^1(V)$이고 $\lVert \operatorname{res}_V u \rVert_{\mathbf{H}^1} \le \lVert u \rVert_{\mathbf{H}^1}$이다.
   - (ii) $V$와 $W$가 서로소인 열린집합이고 $\Omega = V \cup W$라 하자. $u \in \mathbf{L}^2(\Omega)$가 $\mathbf{H}^1(\Omega)$의 원소인 것은 정확히 $\operatorname{res}_V u \in \mathbf{H}^1(V)$이고 $\operatorname{res}_W u \in \mathbf{H}^1(W)$일 때이고, 그때 $\lVert u \rVert_{\mathbf{H}^1}^2$은 두 제한의 노름의 제곱의 합이다.
3. (점을 빼기) $n \ge 2$이고 $S$가 $\Omega$의 유한 부분집합이면, $u \in \mathbf{L}^2(\Omega)$가 $\mathbf{H}^1(\Omega)$의 원소인 것은 정확히 $\operatorname{res}_{\Omega - S} u \in \mathbf{H}^1(\Omega - S)$일 때이다. $\operatorname{res}_{\Omega - S}$는 $\mathbf{H}^1(\Omega)$에서 $\mathbf{H}^1(\Omega - S)$로의 내적을 보존하는 선형 전단사이다.
4. (크기)
   - (i) $\{J_\Omega\varphi : \varphi \in C_c^\infty(\Omega)\} \subseteq \mathbf{H}^1(\Omega)$이고, $\mathbf{H}^1(\Omega)$는 $\mathbf{L}^2(\Omega)$에서 조밀하다.
   - (ii) $\Omega = \emptyset$이면 $\mathbf{H}^1(\Omega) = \mathbf{L}^2(\Omega) = \{0\}$이다. $\Omega \ne \emptyset$이면 $\mathbf{H}^1(\Omega) \ne \mathbf{L}^2(\Omega)$이고, 모든 $u \in \mathbf{H}^1(\Omega)$에서 $\lVert u \rVert_{\mathbf{H}^1} \le C\lVert u \rVert$인 실수 $C$는 없다.
:::

:::english
Let $\Omega$ be an open subset of $\mathbb{R}^n$. The notations $\mathbf{L}^2(\Omega)$, $J_\Omega f$, $\mathbf{L}^2(\Omega)^m$ are as in the entry on the space $\mathbf{L}^2$ of an open set, $\operatorname{res}_V$ as in the entry on restriction and extension by zero, $\mathsf{D}_j u$ and $\mathsf{D}u$ as in the entry on weak derivatives, and $C_c^1(\Omega)$ as in the entry on square-integrable functions on an open set. The scalars of Hilbert spaces are the real numbers.

**The space $\mathbf{H}^1(\Omega)$.** Let $\mathbf{H}^1(\Omega)$ be the set of all $u \in \mathbf{L}^2(\Omega)$ for which $\mathsf{D}_j u$ exists for every $j \in \{1, \dots, n\}$. We call it the first-order **Sobolev space** of $\Omega$. For $u, v \in \mathbf{H}^1(\Omega)$ put
$$
\begin{gathered}
\langle u, v \rangle_{\mathbf{H}^1} = \langle u, v \rangle + \sum_{j=1}^{n} \langle \mathsf{D}_j u, \mathsf{D}_j v \rangle, \\
\lVert u \rVert_{\mathbf{H}^1}^2 = \lVert u \rVert^2 + \lVert \mathsf{D}u \rVert^2.
\end{gathered}
$$
This symbol, a bold $\mathbf{H}$ with a superscript and an open set, does not denote cohomology.

The following hold.

1. (Hilbert space) The set $\mathbf{H}^1(\Omega)$ is a subspace of $\mathbf{L}^2(\Omega)$ and a separable Hilbert space with $\langle \cdot, \cdot \rangle_{\mathbf{H}^1}$. The map sending $u$ to $(u, \mathsf{D}_1 u, \dots, \mathsf{D}_n u)$ is linear and preserves the inner product, and its image is a closed subspace of $\mathbf{L}^2(\Omega)^{n+1}$. We have $\lVert u \rVert \le \lVert u \rVert_{\mathbf{H}^1}$.
2. (Restriction and splitting)
   - (i) If $V \subseteq \Omega$ is open and $u \in \mathbf{H}^1(\Omega)$, then $\operatorname{res}_V u \in \mathbf{H}^1(V)$ and $\lVert \operatorname{res}_V u \rVert_{\mathbf{H}^1} \le \lVert u \rVert_{\mathbf{H}^1}$.
   - (ii) Let $V$ and $W$ be disjoint open sets with $\Omega = V \cup W$. An element $u \in \mathbf{L}^2(\Omega)$ lies in $\mathbf{H}^1(\Omega)$ exactly when $\operatorname{res}_V u \in \mathbf{H}^1(V)$ and $\operatorname{res}_W u \in \mathbf{H}^1(W)$, and then $\lVert u \rVert_{\mathbf{H}^1}^2$ is the sum of the squares of the norms of the two restrictions.
3. (Removing points) If $n \ge 2$ and $S$ is a finite subset of $\Omega$, then $u \in \mathbf{L}^2(\Omega)$ lies in $\mathbf{H}^1(\Omega)$ exactly when $\operatorname{res}_{\Omega - S} u \in \mathbf{H}^1(\Omega - S)$. The map $\operatorname{res}_{\Omega - S}$ is a linear bijection from $\mathbf{H}^1(\Omega)$ to $\mathbf{H}^1(\Omega - S)$ preserving the inner product.
4. (Size)
   - (i) We have $\{J_\Omega\varphi : \varphi \in C_c^\infty(\Omega)\} \subseteq \mathbf{H}^1(\Omega)$, and $\mathbf{H}^1(\Omega)$ is dense in $\mathbf{L}^2(\Omega)$.
   - (ii) If $\Omega = \emptyset$, then $\mathbf{H}^1(\Omega) = \mathbf{L}^2(\Omega) = \{0\}$. If $\Omega \ne \emptyset$, then $\mathbf{H}^1(\Omega) \ne \mathbf{L}^2(\Omega)$, and there is no real number $C$ with $\lVert u \rVert_{\mathbf{H}^1} \le C\lVert u \rVert$ for all $u \in \mathbf{H}^1(\Omega)$.
:::

## 직관

팽팽한 막의 모양 $u$에는 두 가지 크기가 있습니다. 하나는 막이 얼마나 멀리 밀려났는가이고, 다른 하나는 막이 얼마나 늘어났는가입니다. 늘어난 정도는 기울기의 제곱을 적분한 에너지로 잽니다. $\mathbf{H}^1(\Omega)$는 두 크기가 모두 유한한 모양들의 공간입니다.

연속미분가능한 함수만 모으면 이 크기로 재었을 때 빈틈이 있습니다. 모양들이 서로 가까워지는데 그 끝에 놓일 함수가 연속미분가능하지 않을 수 있습니다. 약한 도함수를 쓰면 빈틈이 없습니다. 완비인 공간에서는 사영과 리스 표현 정리를 쓸 수 있으므로, 방정식의 해를 이 공간에서 찾습니다.

## 증명

:::idea
$u$와 그 약한 도함수를 나란히 적은 $(u, \mathsf{D}_1u, \dots, \mathsf{D}_nu)$ 전체는 시험함수마다 하나씩인 연속인 일차식으로 정해지므로 닫힌 부분공간이다.
:::

:::hint
$\mathbf{L}^2(\Omega)^{n+1}$의 원소 $(u, w_1, \dots, w_n)$이 상에 드는 것은 정확히 모든 시험함수 $\varphi$와 $j$에서 $\langle u, J_\Omega(\partial_j\varphi) \rangle + \langle w_j, J_\Omega\varphi \rangle = 0$일 때이다.
:::

:::proof
**(1).** 약한 도함수의 (4)의 (i)에 의해 $\mathbf{H}^1(\Omega)$는 부분공간이고 $G(u) = (u, \mathsf{D}_1u, \dots, \mathsf{D}_nu)$는 선형이다. $\langle u, v \rangle_{\mathbf{H}^1}$은 $\mathbf{L}^2(\Omega)^{n+1}$에서의 $\langle G(u), G(v) \rangle$이고, $G$는 첫 성분 때문에 단사이므로 이것은 내적이다. $G$의 상은 $\varphi \in C_c^1(\Omega)$와 $j$마다
$$
\langle u, J_\Omega(\partial_j\varphi) \rangle + \langle w_j, J_\Omega\varphi \rangle = 0
$$
을 만족하는 $(u, w_1, \dots, w_n)$의 집합의 교집합이다. 이 집합들은 유계 범함수의 핵이므로 닫힌 부분공간이고, 교집합도 그렇다. $\mathbf{L}^2(\Omega)^{n+1}$은 가분인 힐베르트 공간이므로 [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 (5)의 (i)과 [[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (5)에 의해 그 닫힌 부분공간도 가분인 힐베르트 공간이고, $G$로 이것과 이어지는 $\mathbf{H}^1(\Omega)$도 그렇다.

**(2).** (i) 약한 도함수의 (5)의 (i)과 제한의 노름이 $1$ 이하라는 것에서 나온다. (ii) $u \in \mathbf{H}^1(\Omega)$이면 (i)이다. 거꾸로 두 제한이 $\mathbf{H}^1$의 원소이면 $w_j = \operatorname{ext}_\Omega\mathsf{D}_j(\operatorname{res}_V u) + \operatorname{ext}_\Omega\mathsf{D}_j(\operatorname{res}_W u)$로 둔다. 제한과 영 연장의 (2)의 (ii)에 의해 $\operatorname{res}_V w_j = \mathsf{D}_j(\operatorname{res}_V u) + \operatorname{res}_V(\operatorname{ext}_\Omega\mathsf{D}_j(\operatorname{res}_W u))$인데, $W$의 시험함수를 $0$으로 늘인 함수는 $V$에서 $0$이므로 연속성에 의해 둘째 항은 $0$이다. $W$에서도 같으므로 약한 도함수의 (5)의 (ii)에 의해 $w_j = \mathsf{D}_ju$이다. 노름의 식은 제한과 영 연장의 (3)이다.

**(3).** [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)의 (iv)에 의해 $S$는 $\Omega$에서 뺄 수 있는 집합이다. 제한과 영 연장의 (3)을 $q = 1$, $V_1 = \Omega - S$에 쓰면 $\operatorname{res}_{\Omega - S} : \mathbf{L}^2(\Omega) \to \mathbf{L}^2(\Omega - S)$는 내적을 보존하고, 그 항목의 (2)의 (ii)에 의해 전사이다. $u \in \mathbf{H}^1(\Omega)$이면 (2)의 (i)이다. 거꾸로 $\operatorname{res}_{\Omega - S}u \in \mathbf{H}^1(\Omega - S)$이면 $\operatorname{res}_{\Omega - S}w_j = \mathsf{D}_j(\operatorname{res}_{\Omega - S}u)$인 $w_j \in \mathbf{L}^2(\Omega)$가 하나씩 있고, 이미 아는 함수의 약한 도함수의 (3)의 (i)에 의해 $w_j = \mathsf{D}_ju$이다. 도함수의 내적도 보존되므로 $\mathbf{H}^1$의 내적이 보존된다.

**(4).** (i) 이미 아는 함수의 약한 도함수의 (1)의 (i)과 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (5)이다. (ii) $\Omega = \emptyset$이면 분명하다. $\Omega \ne \emptyset$이면 $C(p, r) \subseteq \Omega$인 공을 잡는다. 이미 아는 함수의 약한 도함수의 (4)의 (iii)에 의해 $B(p, r)$의 지시함수가 주는 원소는 $\mathbf{H}^1(\Omega)$에 들지 않는다. 부등식의 $C$가 있다고 하자. 그러면 모든 $\varphi \in C_c^\infty(\Omega)$에서 $\lVert \partial_j\varphi \rVert_\Omega \le C\lVert \varphi \rVert_\Omega$이고, 모든 $u \in \mathbf{L}^2(\Omega)$에서 $|\langle u, J_\Omega(\partial_j\varphi) \rangle| \le C\lVert u \rVert\lVert \varphi \rVert_\Omega$이다. 약한 도함수의 (3)에 의해 $\mathbf{H}^1(\Omega) = \mathbf{L}^2(\Omega)$가 되어 모순이다.
:::

## 예시와 반례

:::example[일차함수]
$\Omega = (0, 1) \times (0, 1)$이고 $f(x) = x_1$이라 합시다. $\mathsf{D}_1(J_\Omega f) = J_\Omega 1$이고 $\mathsf{D}_2(J_\Omega f) = 0$이므로 $\lVert J_\Omega f \rVert_{\mathbf{H}^1}^2 = \frac{1}{3} + 1 = \frac{4}{3}$입니다.
:::

:::example[빠르게 흔들리는 함수]
$\Omega = (0, \pi)$이고 $f_m(x) = \sin mx$라 합시다. $m$이 자연수이면 $\lVert J_\Omega f_m \rVert^2 = \frac{\pi}{2}$이고 도함수의 제곱의 적분은 $\frac{m^2\pi}{2}$이므로 $\lVert J_\Omega f_m \rVert_{\mathbf{H}^1}^2 = \frac{(1 + m^2)\pi}{2}$입니다. $\mathbf{L}^2$의 크기는 그대로인데 $\mathbf{H}^1$의 크기는 한없이 커집니다. (4)의 (ii)의 $C$가 없다는 것이 이 구간에서 바로 보입니다.
:::

:::counterexample[일차원에서는 점을 뺄 수 없다]
$\Omega = (-1, 1)$이고 $S = \{0\}$이라 합시다. $(0, 1)$의 지시함수가 주는 원소를 $\Omega - S$로 제한한 것은 $\mathbf{H}^1(\Omega - S)$의 원소이고 약한 도함수가 $0$입니다. 그러나 $\Omega$에서는 약한 도함수가 없습니다. (3)에서 $n \ge 2$가 필요합니다.
:::

:::counterexample[연속미분가능한 함수만으로는 완비가 아니다]
$\Omega = (-1, 1)$에서 $f_m(x) = \sqrt{x^2 + 1/m}$은 연속미분가능하고, $\mathbf{H}^1(\Omega)$에서 $|x|$가 주는 원소로 수렴합니다. 도함수의 차이 $x/\sqrt{x^2 + 1/m} - x/|x|$는 크기가 $1$ 이하이고 $|x| \ge \eta$에서 고르게 $0$으로 가기 때문입니다. $|x|$가 주는 원소를 주는 연속함수는 $|x|$뿐이고, 이 함수는 연속미분가능하지 않습니다.
:::

## 확인 질문

:::check[$\Omega$가 유계가 아니면 $0$이 아닌 상수함수가 주는 원소는 $\mathbf{H}^1(\Omega)$에 드는가?]
$\int_\Omega 1 < \infty$일 때만 그렇습니다. $\Omega = \mathbb{R}^n$이면 이런 상수함수는 $\mathbf{L}^2(\mathbb{R}^n)$의 원소를 주지 않습니다. 유계가 아니어도 $\int_\Omega 1$이 유한한 열린집합에서는 상수가 원소를 주고, 그 약한 기울기는 $0$입니다.
:::

:::check[$\lVert \mathsf{D}u \rVert$만으로 $\mathbf{H}^1(\Omega)$의 노름이 되는가?]
일반적으로 아닙니다. 공집합이 아닌 유계 열린집합에서 $u = J_\Omega 1$이면 $\lVert \mathsf{D}u \rVert = 0$이지만 $u \ne 0$입니다.
:::
