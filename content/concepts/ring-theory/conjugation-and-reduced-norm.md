---
title: 사원수 대수의 켤레와 노름 형식
title_en: Conjugation and the Norm Form of a Quaternion Algebra
aliases: [사원수의 노름, 노름 형식, 순사원수, quaternion conjugation, norm form, pure quaternions]
kind: theorem
field: ring-theory
msc: ["16K20", "11E04"]
level: undergrad
summary: 사원수 대수의 원소에서 1의 계수만 남기고 부호를 바꾼 것을 켤레라 하고, 원소와 켤레의 곱을 노름이라 한다. 노름은 바탕 체의 값을 갖고 곱을 보존하며 가역인지를 판정한다. 켤레와 노름은 기저를 고른 방법에 상관없고, 노름은 변수가 넷인 비퇴화 이차형식이며, 행렬대수에서는 행렬식이고 중심 단순 대수의 축소 노름과 같다.
requires: [field, characteristic-of-a-ring, quaternion-algebra, center-and-opposite-ring, division-ring, quadratic-form-over-a-field, equivalent-quadratic-forms, nondegenerate-quadratic-form, diagonalization-of-quadratic-forms, matrix-ring-over-a-ring, determinant-over-a-field, trace-over-a-field, quaternion, ring-homomorphism, base-change-of-an-algebra, splitting-by-a-finite-extension, reduced-trace-and-norm, basis-over-a-field, linear-maps-over-a-field]
proof: full
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "7.1절 Quaternion Algebras and Brauer group, Lemma 7.3, Definition 7.4, Remark 7.5, p.84–85; Lemma 7.7, p.85"
    checked: original
    note: "(1), (3), (4)의 진술과 (5)의 행렬대수 부분이 있다. 출처는 Lemma 7.3 을 직접 계산으로 확인하라고 하고, Remark 7.5 에서 노름과 대각합이 중심 단순 대수의 축소 노름, 축소 대각합과 같다고 증명 없이 적는다. 출처의 쌍선형 형식은 이차형식의 두 배를 대각선 값으로 갖는 것이라 tr(xȳ) 이고, 이 사이트의 것은 그 절반이다. (6)의 증명은 스칼라 확대도 사원수 대수라는 것과 (3), (5)로 한다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "5절 Constructive rereading of a proof by Becher, Some results about quaternion algebras, p.12"
    checked: original
    note: "켤레 q^I 와 노름 N(q), 곱셈성, 가역인 조건, 순사원수의 세 가지 특징이 증명 없이 적혀 있다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.10절, Problem 3.23 (c), (d), p.44"
    checked: original
    note: "출처는 실수 위의 사원수에서 켤레가 곱의 순서를 바꾼다는 것과 네 제곱의 합인 노름이 곱셈적이라는 것을 보이라고 한다. (3)의 (iii)과 (2)의 (ii)에서 a = b = −1 인 경우이고, 예시 '네 제곱의 합의 곱'과 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]이고 $a, b \in k^{\times}$이며, $Q = \operatorname{Quat}_k(a, b)$와 그 기저 $1, i, j, l$은 [[quaternion-algebra|체 위의 사원수 대수]]의 것이라 하자. 반대환 $Q^{\mathrm{op}}$와 $k \subseteq Z(Q)$로 보는 약속은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다. 이차형식과 $b_q$, 제한은 [[quadratic-form-over-a-field|체 위의 이차형식]], 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], 비퇴화는 [[nondegenerate-quadratic-form|비퇴화 이차형식]], 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 것이다.

**켤레, 대각합, 노름.** $x, y, z, w \in k$이고 $q = x + yi + zj + wl$일 때
$$
\begin{aligned}
\overline{q} &= x - yi - zj - wl, \\
\operatorname{trd}(q) &= 2x, \\
\operatorname{nrd}(q) &= x^2 - ay^2 - bz^2 + abw^2
\end{aligned}
$$
로 정하고, 차례로 $q$의 **켤레**(conjugate), **대각합**(trace), **노름**(norm)이라 한다. 뒤의 둘은 $k$의 원소이다. $Q_0 = \{q \in Q : \operatorname{trd}(q) = 0\}$의 원소를 **순사원수**(pure quaternion)라 한다. $2 \ne 0$이므로 $Q_0$은 $i, j, l$을 기저로 갖는 부분공간이다.

다음이 성립한다. $q, r \in Q$이고 $c \in k$이다.

1. (켤레)
   - (i) $q$를 $\overline{q}$로 보내는 함수는 $k$-선형이고 $\overline{\overline{q}} = q$, $\overline{c} = c$, $\overline{qr} = \overline{r}\,\overline{q}$이다. 따라서 이 함수는 $k$-대수의 동형사상 $Q \to Q^{\mathrm{op}}$이다.
   - (ii) $q + \overline{q} = \operatorname{trd}(q)$이고 $q\overline{q} = \overline{q}q = \operatorname{nrd}(q)$이다. 따라서
     $$
     q^2 - \operatorname{trd}(q)\,q + \operatorname{nrd}(q) = 0
     $$
     이다.
2. (대각합과 노름)
   - (i) $\operatorname{trd}$는 $k$-선형이고 $\operatorname{trd}(qr) = \operatorname{trd}(rq)$이다.
   - (ii) $\operatorname{nrd}(qr) = \operatorname{nrd}(q)\operatorname{nrd}(r)$이고 $\operatorname{nrd}(c) = c^2$이다.
   - (iii) $q$가 $Q$의 가역원인 것은 정확히 $\operatorname{nrd}(q) \ne 0$일 때이고, 이때 $q^{-1} = \operatorname{nrd}(q)^{-1}\overline{q}$이다. 따라서 $Q$가 [[division-ring|나눗셈환]]인 것은 정확히 $0$이 아닌 모든 $q \in Q$에서 $\operatorname{nrd}(q) \ne 0$일 때이다.
3. (기저를 고른 방법에 상관없다)
   - (i) $Q_0 = \{0\} \cup \{q \in Q : q \notin k,\ q^2 \in k\}$이다. $v \in Q_0$이면 $\overline{v} = -v$이고 $v^2 = -\operatorname{nrd}(v)$이다.
   - (ii) $a', b' \in k^{\times}$이고 $f : Q \to \operatorname{Quat}_k(a', b')$이 $k$-대수의 동형사상이면 $f(Q_0) = \operatorname{Quat}_k(a', b')_0$이고, 모든 $q \in Q$에서 $f(\overline{q}) = \overline{f(q)}$, $\operatorname{trd}(f(q)) = \operatorname{trd}(q)$, $\operatorname{nrd}(f(q)) = \operatorname{nrd}(q)$이다.
   - (iii) $A$가 $k$ 위의 사원수 대수이면 동형사상 $g : \operatorname{Quat}_k(a, b) \to A$를 하나 잡아 $A$의 켤레, $\operatorname{trd}$, $\operatorname{nrd}$, $A_0$을 $g$로 옮겨 정한다. 이것은 $a$, $b$, $g$에 상관없고, (1), (2), (3)의 (i)은 $A$에서도 성립한다.
4. (노름 형식)
   - (i) $\operatorname{nrd} : Q \to k$는 비퇴화 이차형식이고 $\mathsf{q}[1, -a, -b, ab]$와 동치이다. $1, i, j, l$은 $\operatorname{nrd}$에 관하여 직교인 기저이고, 이 기저에 관한 대칭행렬의 행렬식은 $(ab)^2$이다. 이 이차형식을 $Q$의 **노름 형식**(norm form)이라 한다.
   - (ii) $b_{\operatorname{nrd}}(q, r) = 2^{-1}\operatorname{trd}(q\overline{r})$이다.
   - (iii) $\operatorname{nrd}$를 $Q_0$으로 제한한 것은 비퇴화이고 $\mathsf{q}[-a, -b, ab]$와 동치이다. $v, w \in Q_0$이면 $b_{\operatorname{nrd}}(v, w) = -2^{-1}(vw + wv)$이다. 따라서 $b_{\operatorname{nrd}}(v, w) = 0$인 것은 정확히 $vw = -wv$일 때이다.
5. (행렬대수와 실수의 사원수)
   - (i) 사원수 대수 $M_{2 \times 2}(k)$([[matrix-ring-over-a-ring|환 위의 행렬환]])에서 $N \in M_{2 \times 2}(k)$의 대각합은 [[trace-over-a-field|대각합]] $\operatorname{tr} N$이고 노름은 [[determinant-over-a-field|행렬식]] $\det N$이며 $\overline{N} = (\operatorname{tr} N) I_2 - N$이다.
   - (ii) $\mathbb{R}$ 위의 사원수 대수 $\mathbf{H}$에서 $q \in \mathbf{H}$의 켤레는 [[quaternion|사원수]]의 $q^*$이고, 노름은 $|q|^2$이다.
6. (축소 노름과의 관계) 체 $K$와 $\eta(1) = 1$인 [[ring-homomorphism|환 준동형]] $\eta : k \to K$가 $Q$를 분해한다고 하고, $K$와 $\eta$에 대하여 정한 [[reduced-trace-and-norm|축소 대각합과 축소 노름]]을 이 문장에서만 $\operatorname{trd}_K$, $\operatorname{nrd}_K$로 쓰자. 모든 $q \in Q$에서
   $$
   \begin{aligned}
   \operatorname{trd}_K(q) &= \eta(\operatorname{trd}(q)), \\
   \operatorname{nrd}_K(q) &= \eta(\operatorname{nrd}(q))
   \end{aligned}
   $$
   이다. 곧 $Q$의 원소의 축소 대각합과 축소 노름은 $\eta(k)$에 속하고, 어느 $K$로 계산해도 $k$의 같은 원소에서 온다.
:::

:::english
Let $k$ be a field of characteristic different from $2$, let $a, b \in k^{\times}$, and let $Q = \operatorname{Quat}_k(a, b)$ with its basis $1, i, j, l$ be as in the entry on quaternion algebras over a field. The opposite ring $Q^{\mathrm{op}}$ and the convention $k \subseteq Z(Q)$ are those of the entry on the center and the opposite ring. Quadratic forms, $b_q$, restriction, equivalence, nondegeneracy and the diagonal forms $\mathsf{q}[a_1, \dots, a_n]$ are those of the corresponding entries.

**Conjugate, trace, norm.** For $x, y, z, w \in k$ and $q = x + yi + zj + wl$ put
$$
\begin{aligned}
\overline{q} &= x - yi - zj - wl, \\
\operatorname{trd}(q) &= 2x, \\
\operatorname{nrd}(q) &= x^2 - ay^2 - bz^2 + abw^2.
\end{aligned}
$$
These are called the **conjugate**, the **trace** and the **norm** of $q$; the last two are elements of $k$. The elements of $Q_0 = \{q \in Q : \operatorname{trd}(q) = 0\}$ are called **pure quaternions**. Since $2 \ne 0$, $Q_0$ is the subspace with basis $i, j, l$.

The following hold, where $q, r \in Q$ and $c \in k$.

1. (Conjugation)
   - (i) The function sending $q$ to $\overline{q}$ is $k$-linear, and $\overline{\overline{q}} = q$, $\overline{c} = c$, $\overline{qr} = \overline{r}\,\overline{q}$. Hence it is an isomorphism of $k$-algebras $Q \to Q^{\mathrm{op}}$.
   - (ii) $q + \overline{q} = \operatorname{trd}(q)$ and $q\overline{q} = \overline{q}q = \operatorname{nrd}(q)$. Hence
     $$
     q^2 - \operatorname{trd}(q)\,q + \operatorname{nrd}(q) = 0.
     $$
2. (Trace and norm)
   - (i) $\operatorname{trd}$ is $k$-linear and $\operatorname{trd}(qr) = \operatorname{trd}(rq)$.
   - (ii) $\operatorname{nrd}(qr) = \operatorname{nrd}(q)\operatorname{nrd}(r)$ and $\operatorname{nrd}(c) = c^2$.
   - (iii) $q$ is a unit of $Q$ exactly when $\operatorname{nrd}(q) \ne 0$, and then $q^{-1} = \operatorname{nrd}(q)^{-1}\overline{q}$. Hence $Q$ is a division ring exactly when $\operatorname{nrd}(q) \ne 0$ for all nonzero $q \in Q$.
3. (Independence of the basis)
   - (i) $Q_0 = \{0\} \cup \{q \in Q : q \notin k,\ q^2 \in k\}$. If $v \in Q_0$, then $\overline{v} = -v$ and $v^2 = -\operatorname{nrd}(v)$.
   - (ii) If $a', b' \in k^{\times}$ and $f : Q \to \operatorname{Quat}_k(a', b')$ is an isomorphism of $k$-algebras, then $f(Q_0) = \operatorname{Quat}_k(a', b')_0$, and $f(\overline{q}) = \overline{f(q)}$, $\operatorname{trd}(f(q)) = \operatorname{trd}(q)$, $\operatorname{nrd}(f(q)) = \operatorname{nrd}(q)$ for all $q \in Q$.
   - (iii) If $A$ is a quaternion algebra over $k$, choose an isomorphism $g : \operatorname{Quat}_k(a, b) \to A$ and define conjugation, $\operatorname{trd}$, $\operatorname{nrd}$ and $A_0$ on $A$ by transport along $g$. This does not depend on $a$, $b$, $g$, and (1), (2) and (3)(i) hold for $A$ as well.
4. (The norm form)
   - (i) $\operatorname{nrd} : Q \to k$ is a nondegenerate quadratic form equivalent to $\mathsf{q}[1, -a, -b, ab]$. The basis $1, i, j, l$ is orthogonal for $\operatorname{nrd}$, and the determinant of the symmetric matrix with respect to this basis is $(ab)^2$. This quadratic form is called the **norm form** of $Q$.
   - (ii) $b_{\operatorname{nrd}}(q, r) = 2^{-1}\operatorname{trd}(q\overline{r})$.
   - (iii) The restriction of $\operatorname{nrd}$ to $Q_0$ is nondegenerate and equivalent to $\mathsf{q}[-a, -b, ab]$. If $v, w \in Q_0$, then $b_{\operatorname{nrd}}(v, w) = -2^{-1}(vw + wv)$. Hence $b_{\operatorname{nrd}}(v, w) = 0$ exactly when $vw = -wv$.
5. (The matrix algebra and the real quaternions)
   - (i) In the quaternion algebra $M_{2 \times 2}(k)$, the trace of $N \in M_{2 \times 2}(k)$ is the matrix trace $\operatorname{tr} N$, its norm is the determinant $\det N$, and $\overline{N} = (\operatorname{tr} N) I_2 - N$.
   - (ii) In the quaternion algebra $\mathbf{H}$ over $\mathbb{R}$, the conjugate of $q \in \mathbf{H}$ is the $q^*$ of the entry on quaternions, and its norm is $|q|^2$.
6. (Relation with the reduced norm) Suppose that a field $K$ with a ring homomorphism $\eta : k \to K$, $\eta(1) = 1$, splits $Q$, and in this sentence write $\operatorname{trd}_K$, $\operatorname{nrd}_K$ for the reduced trace and reduced norm defined by $K$ and $\eta$. For all $q \in Q$,
   $$
   \begin{aligned}
   \operatorname{trd}_K(q) &= \eta(\operatorname{trd}(q)), \\
   \operatorname{nrd}_K(q) &= \eta(\operatorname{nrd}(q)).
   \end{aligned}
   $$
   That is, the reduced trace and reduced norm of an element of $Q$ lie in $\eta(k)$, and they come from the same element of $k$ whichever $K$ is used.
:::

## 직관

복소수 $x + yi$에 켤레 $x - yi$를 곱하면 $i$가 사라지고 $x^2 + y^2$이 남습니다. 사원수 대수에서도 같은 일이 일어납니다. $i$, $j$, $l$은 서로 순서를 바꾸면 부호가 바뀌므로 $(yi + zj + wl)^2$을 펼치면 섞인 항이 둘씩 지워지고, $k$의 원소 $ay^2 + bz^2 - abw^2$만 남습니다. 그래서 $q\overline{q}$는 $k$의 원소입니다.

노름은 원소마다 $k$의 수를 하나씩 주고 곱을 곱으로 옮깁니다. 따라서 "$q$로 나눌 수 있는가?"라는 비가환 대수의 물음이 "$\operatorname{nrd}(q)$가 $0$인가?"라는 물음으로 바뀝니다. 그런데 $\operatorname{nrd}$는 변수가 넷인 이차형식입니다. 사원수 대수가 나눗셈환인지, 두 사원수 대수가 같은지를 이차형식의 이론으로 물을 수 있게 된 것입니다.

켤레를 $1, i, j, l$의 계수로 정했으므로 다른 기저를 쓰면 다른 켤레가 나올 것처럼 보입니다. (3)은 그렇지 않다고 합니다. $1$의 계수가 $0$이라는 것을 "$k$에 들지 않지만 제곱하면 $k$에 든다"는, 기저가 나오지 않는 말로 바꿀 수 있기 때문입니다.

## 증명

:::idea
$q$를 $k$의 원소 $x$와 순사원수 $v$의 합으로 쓰면 모든 계산이 $v^2 \in k$라는 한 가지로 줄어든다. 기저에 상관없다는 것은 순사원수를 제곱으로 알아보는 (3)의 (i)에서 나오고, 행렬식과 축소 노름과의 관계는 그것을 동형사상에 써서 얻는다.
:::

:::hint
$u$, $v$가 $i$, $j$, $l$ 가운데 서로 다른 둘이면 $uv$는 나머지 하나의 배수이고 $uv = -vu$이다. $\overline{uv}$와 $\overline{v}\,\overline{u}$를 견준다.
:::

:::hint
(3)의 (i)에서 $q = x + v$이면 $q^2 = x^2 + v^2 + 2xv$이다. 이것이 $k$에 드는 때는 언제인가?
:::

:::hint
(6)에서 $Q_K$는 $K$ 위의 사원수 대수이다. $Q_K$에서 $M_{2 \times 2}(K)$로 가는 동형사상에 (3)을 쓴다.
:::

:::proof
$q$를 $x + v$($x \in k$, $v \in Q_0$) 꼴로 쓴다. 이 꼴은 하나뿐이고 $\overline{q} = x - v$이다.

**순사원수의 제곱.** $v = yi + zj + wl$이라 하자. 곱셈표에 의해 $i$, $j$, $l$ 가운데 서로 다른 둘 $u$, $u'$은 $uu' = -u'u$를 만족하므로, $v^2$을 펼치면 섞인 항은 둘씩 지워지고
$$
v^2 = ay^2 + bz^2 - abw^2 \in k
$$
이다. 이 식을 (†)라 하자.

**1의 증명.** (i) 선형인 것, $\overline{\overline{q}} = q$, $\overline{c} = c$는 정의에서 나온다. $\overline{qr}$와 $\overline{r}\,\overline{q}$는 모두 $q$와 $r$ 각각에 대하여 선형이므로 기저의 원소에서만 보면 된다. $q$나 $r$이 $1$이면 두 쪽이 같다. $q = r$이 $i$, $j$, $l$ 가운데 하나이면 $q^2 \in k$이고 $\overline{q}\,\overline{q} = (-q)(-q) = q^2$이다. $q$와 $r$이 $i$, $j$, $l$ 가운데 서로 다른 둘이면 $qr$은 나머지 하나의 $k$의 원소 배이므로 $\overline{qr} = -qr = rq = (-r)(-q) = \overline{r}\,\overline{q}$이다. 이 함수는 전단사이고 $1$을 $1$로 보내므로, 환의 중심과 중심화, 반대환의 (3)의 (iv)와 (6)의 (iii)에 의해 $k$-대수의 동형사상 $Q \to Q^{\mathrm{op}}$이다.

(ii) $q + \overline{q} = 2x$이다. $x$는 $v$와 교환하므로 $q\overline{q} = (x + v)(x - v) = x^2 - v^2 = \overline{q}q$이고, (†)에 의해 이것은 $\operatorname{nrd}(q)$이다. 따라서 $q^2 - (q + \overline{q})q + \overline{q}q = 0$이 마지막 식이다.

**2의 증명.** (i) 선형인 것은 분명하다. $r = x' + y'i + z'j + w'l$이면 곱셈표에 의해 $qr$에서 $1$의 계수는 $xx' + ayy' + bzz' - abww'$이고, 이것은 $q$와 $r$을 바꾸어도 같다.

(ii) $\operatorname{nrd}(r) \in k$는 $q$와 교환하므로 (1)에 의해
$$
\begin{aligned}
\operatorname{nrd}(qr) &= qr\,\overline{r}\,\overline{q} = q \operatorname{nrd}(r)\,\overline{q} \\
&= \operatorname{nrd}(q)\operatorname{nrd}(r)
\end{aligned}
$$
이다. $\operatorname{nrd}(c) = c^2$은 정의이다.

(iii) $\operatorname{nrd}(q) \ne 0$이면 $q \cdot \operatorname{nrd}(q)^{-1}\overline{q} = 1 = \operatorname{nrd}(q)^{-1}\overline{q} \cdot q$이다. 거꾸로 $qr = 1$이면 $\operatorname{nrd}(q)\operatorname{nrd}(r) = \operatorname{nrd}(1) = 1$이므로 $\operatorname{nrd}(q) \ne 0$이다. 마지막 문장은 나눗셈환의 정의이다.

**3의 증명.** (i) $q = x + v$이면 $q^2 = (x^2 + v^2) + 2xv$이고 (†)에 의해 앞의 괄호는 $k$에 속한다. 따라서 $q^2 \in k$인 것은 정확히 $2xv \in k$일 때이고, $k \cap Q_0 = \{0\}$이고 $2 \ne 0$이므로 정확히 $x = 0$이거나 $v = 0$일 때이다. $q \notin k$인 것은 정확히 $v \ne 0$일 때이다. 그러므로 $q \notin k$이고 $q^2 \in k$인 것은 정확히 $x = 0$이고 $v \ne 0$일 때, 곧 $q$가 $0$이 아닌 순사원수일 때이다. $v \in Q_0$이면 정의에 의해 $\overline{v} = -v$이고 (1)의 (ii)에 의해 $\operatorname{nrd}(v) = v\overline{v} = -v^2$이다.

(ii) $Q' = \operatorname{Quat}_k(a', b')$이라 하자. $f$는 전단사이고 $k$의 원소를 그대로 두며 곱을 보존하므로, $q \notin k$이고 $q^2 \in k$인 것은 정확히 $f(q) \notin k$이고 $f(q)^2 \in k$일 때이다. (i)에 의해 $f(Q_0) = Q'_0$이다. $q = x + v$이면 $f(q) = x + f(v)$이고 $f(v) \in Q'_0$이므로 $\overline{f(q)} = x - f(v) = f(\overline{q})$이고 $\operatorname{trd}(f(q)) = 2x$이다. 또 $\operatorname{nrd}(f(q)) = f(q)f(\overline{q}) = f(\operatorname{nrd}(q)) = \operatorname{nrd}(q)$이다.

(iii) $g : Q \to A$와 $g' : Q' \to A$가 두 동형사상이면 $g'^{-1} \circ g : Q \to Q'$에 (ii)를 쓰면 $g$로 옮긴 것과 $g'$으로 옮긴 것이 같다. $g$는 $k$의 원소를 그대로 두고 합과 곱을 보존하므로 (1), (2), (3)의 (i)이 $A$로 옮겨진다.

**4의 증명.** (i) $1, i, j, l$에 관한 좌표를 읽는 동형사상 $Q \to k^4$를 $T$라 하면 정의에 의해 $\operatorname{nrd} = \mathsf{q}[1, -a, -b, ab] \circ T$이다. 체 위의 이차형식의 (6)의 (iii)에 의해 $\operatorname{nrd}$는 이차형식이고 대각형과 동치이며, $T$는 기저 $1, i, j, l$을 표준기저로 보낸다. 이차형식의 대각화의 (1)의 (i)에 의해 $1, i, j, l$은 직교인 기저이고 대칭행렬의 행렬식은 $1 \cdot (-a)(-b)(ab) = (ab)^2$이다. 이것이 $0$이 아니므로 비퇴화 이차형식의 (1)의 (i)에 의해 $\operatorname{nrd}$는 비퇴화이다.

(ii) (1)에 의해
$$
\begin{aligned}
&\operatorname{nrd}(q + r) - \operatorname{nrd}(q) - \operatorname{nrd}(r) \\
&\quad = q\overline{r} + r\overline{q} = q\overline{r} + \overline{q\overline{r}} = \operatorname{trd}(q\overline{r})
\end{aligned}
$$
이고, 체 위의 이차형식의 (1)에 의해 $b_{\operatorname{nrd}}(q, r)$은 이것의 $2^{-1}$배이다.

(iii) $i, j, l$은 $Q_0$의 기저이고, 체 위의 이차형식의 (6)의 (i)에 의해 $\operatorname{nrd}$의 $Q_0$으로의 제한에 관하여 직교이며 그 값은 $-a$, $-b$, $ab$이다. 이차형식의 대각화의 (2)의 (ii)에 의해 제한한 것은 $\mathsf{q}[-a, -b, ab]$와 동치이고, 계수가 모두 $0$이 아니므로 같은 항목의 (1)의 (ii)와 비퇴화 이차형식의 (2)에 의해 비퇴화이다. $v, w \in Q_0$이면 $v\overline{w} + w\overline{v} = -(vw + wv)$이고, (ii)의 계산에 의해 이것의 $2^{-1}$배가 $b_{\operatorname{nrd}}(v, w)$이다.

**5의 증명.** (i) $A = M_{2 \times 2}(k)$는 체 위의 사원수 대수의 (4)의 (iii)에 의해 사원수 대수이다. $N = \begin{pmatrix} \alpha & \beta \\ \gamma & \delta \end{pmatrix}$를 직접 곱하면
$$
N^2 - (\operatorname{tr} N) N + (\det N) I_2 = O
$$
이다. 이 식을 (‡)라 하자. $\operatorname{tr} N = 0$이면 (‡)에 의해 $N^2 \in k$이다. 이때 $N = cI_2$이면 $2c = 0$이므로 $N = O$이다. 따라서 $\operatorname{tr} N = 0$이고 $N \ne O$이면 $N \notin k$, $N^2 \in k$이다. 거꾸로 $N \notin k$이고 $N^2 \in k$이면 (‡)에 의해 $(\operatorname{tr} N)N \in k$이므로 $\operatorname{tr} N = 0$이다. 그러므로 (3)의 (i)에 의해 $A_0 = \{N : \operatorname{tr} N = 0\}$이다.

$N$이 아무 행렬이면 $t = 2^{-1}\operatorname{tr} N$에 대하여 $\operatorname{tr}(N - tI_2) = 0$이므로 $N = tI_2 + (N - tI_2)$는 $k$의 원소와 순사원수의 합이다. 따라서 $N$의 대각합은 $2t = \operatorname{tr} N$이고 켤레는 $\overline{N} = tI_2 - (N - tI_2) = (\operatorname{tr} N)I_2 - N$이다. 노름은 $N\overline{N} = (\operatorname{tr} N)N - N^2$이고 (‡)에 의해 $(\det N) I_2$이다.

(ii) 체 위의 사원수 대수의 (5)의 (i)의 동형사상은 $x + yi + zj + wl$을 $x\mathbf{1} + y\mathbf{i} + z\mathbf{j} + w\mathbf{k}$로 보낸다. 그 켤레는 $x\mathbf{1} - y\mathbf{i} - z\mathbf{j} - w\mathbf{k}$이고, 사원수의 (5)에 의해 이것이 $q^*$이며 $qq^* = |q|^2\mathbf{1}$이다.

**6의 증명.** $\deg Q = 2$이므로 [[splitting-by-a-finite-extension|유한 확대에서의 분해와 차수]]의 (2)에 의해 $K$-대수의 동형사상 $\varphi : Q_K \to M_{2 \times 2}(K)$가 있고, $\operatorname{trd}_K(q) = \operatorname{tr} \varphi(1 \otimes q)$, $\operatorname{nrd}_K(q) = \det \varphi(1 \otimes q)$이다. 체 위의 사원수 대수의 (5)의 (ii)에 의해 $Q_K$는 $K$ 위의 사원수 대수이고, $\operatorname{Quat}_K(\eta(a), \eta(b))$에서 오는 동형사상이 $i$, $j$, $l$을 $1 \otimes i$, $1 \otimes j$, $1 \otimes l$로 보낸다. $q = x + yi + zj + wl$이면 [[base-change-of-an-algebra|대수의 스칼라 확대]]의 (1)의 (ii)에 의해
$$
\begin{aligned}
1 \otimes q &= \eta(x) + \eta(y)(1 \otimes i) \\
&\quad + \eta(z)(1 \otimes j) + \eta(w)(1 \otimes l)
\end{aligned}
$$
이다. 따라서 $Q_K$에서 정한 $1 \otimes q$의 대각합은 $2\eta(x) = \eta(\operatorname{trd}(q))$이고 노름은 $\eta(x)^2 - \eta(a)\eta(y)^2 - \eta(b)\eta(z)^2 + \eta(ab)\eta(w)^2 = \eta(\operatorname{nrd}(q))$이다. $\varphi$는 $K$ 위의 두 사원수 대수 사이의 동형사상이므로 (3)에 의해 대각합과 노름을 보존하고, (5)의 (i)에 의해 $M_{2 \times 2}(K)$에서 그것은 $\operatorname{tr}$과 $\det$이다.
:::

## 예시와 반례

:::example[$\operatorname{Quat}_{\mathbb{Q}}(-1, 3)$의 원소를 나누기]
$i^2 = -1$, $j^2 = 3$, $l^2 = 3$이고 노름은 $x^2 + y^2 - 3z^2 - 3w^2$입니다. $q = 1 + i + j$의 노름은 $1 + 1 - 3 = -1$이므로
$$
q^{-1} = -\overline{q} = -1 + i + j
$$
입니다. 실제로 $(i + j)^2 = -1 + 3 + ij + ji = 2$이므로 $q(-1 + i + j) = (i + j)^2 - 1 = 1$입니다. 노름은 음수일 수도 있습니다.
:::

:::example[네 제곱의 합의 곱]
$\operatorname{Quat}_{\mathbb{Q}}(-1, -1)$의 노름은 $x^2 + y^2 + z^2 + w^2$입니다. $q = 1 + i + j$와 $r = 1 + 2l$의 노름은 $3$과 $5$이고
$$
\begin{aligned}
qr &= 1 + i + j + 2l + 2il + 2jl \\
&= 1 + i + j + 2l - 2j + 2i \\
&= 1 + 3i - j + 2l
\end{aligned}
$$
의 노름은 $1 + 9 + 1 + 4 = 15$입니다. 곱셈성 (2)의 (ii)는 네 제곱의 합 둘을 곱하면 다시 네 제곱의 합이 되는 까닭을 줍니다.
:::

:::counterexample[켤레는 곱의 순서를 바꾼다]
$\operatorname{Quat}_k(a, b)$에서 $\overline{ij} = -l$이지만 $\overline{i}\,\overline{j} = (-i)(-j) = l$입니다. $l \ne -l$이므로 켤레는 $Q$에서 $Q$로 가는 환 준동형이 아닙니다.
:::

:::counterexample[대각합과 노름이 같아도 같은 원소는 아니다]
$\operatorname{Quat}_{\mathbb{Q}}(-1, -1)$에서 $i$와 $j$는 대각합이 모두 $0$, 노름이 모두 $1$입니다. (1)의 (ii)에 의해 둘 다 $X^2 + 1$의 근이고, $-i$, $-j$, $l$도 그렇습니다. 체에서는 이차다항식의 근이 둘 이하이지만 비가환 대수에서는 더 많을 수 있습니다.
:::

## 확인 질문

:::check[$q \in Q$를 포함하는 가장 작은 부분대수의 차원은?]
$q \in k$이면 $k$이고 $1$차원입니다. $q \notin k$이면 (1)의 (ii)에 의해 $q^2$은 $1$과 $q$의 일차결합이므로 $\{x + yq : x, y \in k\}$가 부분대수이고 $2$차원입니다. $q$를 포함하는 부분대수는 모두 이것을 포함합니다. 이 부분대수는 가환환입니다.
:::

:::check[$\operatorname{nrd}(q + r) = \operatorname{nrd}(q) + \operatorname{nrd}(r)$인 것은 언제인가?]
(4)의 (ii)에 의해 정확히 $\operatorname{trd}(q\overline{r}) = 0$일 때, 곧 $q$와 $r$이 노름 형식에 관하여 직교할 때입니다. 이를테면 $q \in k$이고 $r \in Q_0$이면 그렇습니다.
:::
