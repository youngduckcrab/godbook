---
title: 헤케 작용소는 서로 바뀐다
title_en: Hecke Operators Commute
aliases: [헤케 작용소의 교환법칙, 헤케 작용소의 합성, commutativity of Hecke operators]
kind: theorem
field: number-theory
msc: ["11F25"]
level: undergrad
proof: full
summary: "두 소수 p 와 l 의 헤케 작용소는 어느 것을 먼저 적용해도 결과가 같다. 두 번 적용한 결과의 계수를 셈하면 p 와 l 을 맞바꾸어도 같은 식이 나온다. 그래서 𝐓_l 은 𝐓_p 의 고유공간을 그 안으로 보내고, 고유공간이 1차원이면 그 원소는 모든 헤케 작용소의 고유벡터이다."
requires: [modular-form, products-of-modular-forms, hecke-operator, q-expansion, eigenvalue-over-a-field, dimension-over-a-field, hecke-operators-on-q-expansions, euclids-lemma, ramanujan-tau-function, prime-number]
sources:
  - ref: stein-modular-forms
    loc: "2.4절 Hecke Operators, Remark 2.27 과 Proposition 2.29, p.23–24, Corollary 2.30, p.24; 3.4절, Example 3.20 의 뒤, p.50"
    checked: original
    note: "출처는 서로소인 m, n 에서 T_{mn} = T_mT_n 이라는 것을 ℤ² 의 부분군을 세어 증명하고, 이것과 소수의 거듭제곱의 점화식 T_{pⁿ} = T_{pⁿ⁻¹}T_p − p^{k−1}T_{pⁿ⁻²} 에서 모든 T_n, T_m 이 교환한다는 것을 얻는다. 이 항목은 소수의 헤케 작용소만 정했으므로 계수의 식으로 바로 견준다. p.50 은 헤케 작용소들이 교환하므로 그 고유공간들이 서로 관련된다고 적는다. (3)이 그런 사실이다."
  - ref: cohen-introduction-modular-forms
    loc: "4절 Hecke Operators: Ramanujan's discoveries, p.32; 5.1절 Euler Products, p.34"
    checked: original
    note: "출처는 T(n)T(m) = Σ d^{k−1}T(nm/d²) 를 계수의 셈으로 보일 수 있다고 하고 셈은 적지 않는다. 오른쪽이 n 과 m 에 대해 대칭이므로 (1)이 여기서 나온다. '$\\mathbf{T}_p$를 두 번 적용하면 $n$번째 계수는 무엇인가?'의 답은 이 식에서 n = m = p 인 경우와 같다. p.34 는 T(n) 들이 교환하는 작용소의 대수를 이룬다고 적고, 스칼라곱을 써서 𝐒_k 에 공통의 고유벡터로 된 기저가 있다는 것을 끌어낸다. (3)은 고유공간이 1차원인 경우만 다루고 스칼라곱을 쓰지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbf{M}_k$와 $\mathbf{S}_k$는 [[modular-form|모듈러 형식과 첨점 형식]]의 것이고, [[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (1)에 의해 $\mathbb{C}$ 위의 벡터공간이다. 헤케 작용소 $\mathbf{T}_p$는 [[hecke-operator|헤케 작용소]], $q$-전개와 그 계수는 [[q-expansion|주기함수의 q-전개]], 고유공간과 고유벡터는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], $\dim_{\mathbb{C}}$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. $q$-전개를 갖는 함수 $h$의 $n$번째 계수를 $a_n(h)$로 쓰고, $x$가 $0$ 이상인 정수가 아니면 $a_x(h)$를 $0$으로 읽는다.

$k$를 정수, $p$와 $l$을 소수라 하자.

1. (**교환**) 모든 $f \in \mathbf{M}_k$에서 $\mathbf{T}_p(\mathbf{T}_l f) = \mathbf{T}_l(\mathbf{T}_p f)$이다.
2. (두 번 적용한 계수) $p \ne l$이고 $f \in \mathbf{M}_k$이면 $0$ 이상인 모든 정수 $n$에서
   $$
   \begin{aligned}
   &a_n(\mathbf{T}_p(\mathbf{T}_l f)) \\
   &\quad = a_{pln}(f) + l^{k-1} a_{pn/l}(f) \\
   &\qquad + p^{k-1} a_{ln/p}(f) \\
   &\qquad + (pl)^{k-1} a_{n/(pl)}(f)
   \end{aligned}
   $$
   이다. 특히 $q$의 계수는 $a_{pl}(f)$이다.
3. (고유공간) $V$를 $\mathbf{M}_k$나 $\mathbf{S}_k$, $\lambda$를 복소수라 하고, $W = \{f \in V : \mathbf{T}_p f = \lambda f\}$라 하자. $f \in W$이면 $\mathbf{T}_l f \in W$이다. $\dim_{\mathbb{C}} W = 1$이면, $W$의 영함수가 아닌 원소는 모든 소수 $l$에서 $\mathbf{T}_l : V \to V$의 고유벡터이다.
:::

:::english
$\mathbf{M}_k$ and $\mathbf{S}_k$ are those of the entry on modular forms and cusp forms, and by (1) of the entry on spaces and products of modular forms they are vector spaces over $\mathbb{C}$. The Hecke operator $\mathbf{T}_p$ is that of the entry on Hecke operators, the $q$-expansion and its coefficients are those of the entry on the $q$-expansion of a periodic function, eigenspaces and eigenvectors those of the entry on eigenvalues over a field, and $\dim_{\mathbb{C}}$ that of the entry on dimension over a field. For a function $h$ having a $q$-expansion, $a_n(h)$ denotes its $n$th coefficient, and $a_x(h)$ is read as $0$ when $x$ is not an integer with $x \ge 0$.

Let $k$ be an integer and let $p$ and $l$ be prime numbers.

1. (**Commutation**) For every $f \in \mathbf{M}_k$, $\mathbf{T}_p(\mathbf{T}_l f) = \mathbf{T}_l(\mathbf{T}_p f)$.
2. (Coefficients after two applications) If $p \ne l$ and $f \in \mathbf{M}_k$, then for every integer $n \ge 0$
   $$
   \begin{aligned}
   &a_n(\mathbf{T}_p(\mathbf{T}_l f)) \\
   &\quad = a_{pln}(f) + l^{k-1} a_{pn/l}(f) \\
   &\qquad + p^{k-1} a_{ln/p}(f) \\
   &\qquad + (pl)^{k-1} a_{n/(pl)}(f).
   \end{aligned}
   $$
   In particular the coefficient of $q$ is $a_{pl}(f)$.
3. (Eigenspaces) Let $V$ be $\mathbf{M}_k$ or $\mathbf{S}_k$, let $\lambda$ be a complex number, and let $W = \{f \in V : \mathbf{T}_p f = \lambda f\}$. If $f \in W$, then $\mathbf{T}_l f \in W$. If $\dim_{\mathbb{C}} W = 1$, then every element of $W$ other than the zero function is an eigenvector of $\mathbf{T}_l : V \to V$ for every prime number $l$.
:::

## 직관

헤케 작용소는 계수를 $p$칸씩 당긴 것과 벌린 것을 더합니다. $p$칸씩 당기고 $l$칸씩 당기는 일은 차례를 바꾸어도 $pl$칸씩 당기는 일입니다. 당기기와 벌리기가 섞이면 조심해야 하지만, 서로 다른 소수라면 $l$칸씩 벌린 것을 $p$칸씩 당기든 그 반대로 하든 결과가 같습니다. $l$의 배수인 자리에만 놓인 수를 $p$의 배수인 자리에서 읽는 일이고, $pn$이 $l$의 배수인 것과 $n$이 $l$의 배수인 것이 같은 말이기 때문입니다.

작용소들이 서로 바뀌면 하나의 고유벡터에서 나머지의 고유벡터를 찾기가 쉬워집니다. $\mathbf{T}_p$의 고유공간에 다른 $\mathbf{T}_l$을 적용해도 그 고유공간 밖으로 나가지 않으므로, 고유공간이 $1$차원이면 $\mathbf{T}_l$이 할 수 있는 일은 상수를 곱하는 것뿐입니다.

## 증명

:::idea
$\mathbf{T}_p(\mathbf{T}_l f)$의 $n$번째 계수에 [[hecke-operators-on-q-expansions|헤케 작용소와 q-전개]]의 (2)를 두 번 쓴다. 나온 식이 $p$와 $l$에 대해 대칭인지 본다.
:::

:::hint
$p \ne l$일 때 $l \mid pn$인 것과 $l \mid n$인 것은 같은가? $p \mid n$이고 $l \mid n/p$인 것은 $n$에 대한 어떤 조건인가?
:::

:::proof
**2의 증명.** $g = \mathbf{T}_l f$라 하자. $g \in \mathbf{M}_k$이고(헤케 작용소의 (1)), 헤케 작용소와 q-전개의 (2)에 의해
$$
\begin{aligned}
a_n(\mathbf{T}_p g) &= a_{pn}(g) + p^{k-1}a_{n/p}(g), \\
a_{pn}(g) &= a_{lpn}(f) + l^{k-1}a_{pn/l}(f)
\end{aligned}
$$
이다. $p \mid n$이면
$$
a_{n/p}(g) = a_{ln/p}(f) + l^{k-1}a_{n/(pl)}(f)
$$
이다. $p \nmid n$이면 $a_{n/p}(g)$는 $0$으로 읽고, [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \nmid ln$이므로 $ln/p$와 $n/(pl)$도 정수가 아니어서 이 등식의 양변이 모두 $0$이다. 대입하면 진술의 식이다. $n = 1$이면 $p/l$, $l/p$, $1/(pl)$이 정수가 아니므로 첫 항만 남는다.

**1의 증명.** $p = l$이면 두 쪽이 같은 함수이다. $p \ne l$이면 (2)의 오른쪽은 $p$와 $l$을 맞바꾸어도 같은 식이다. 따라서 두 함수의 계수가 모두 같고 두 함수는 같다.

**3의 증명.** $f \in W$이면 $\mathbf{T}_l f \in V$이고(헤케 작용소의 (1), (3)), 위의 (1)과 $\mathbf{T}_l$의 선형성(헤케 작용소의 (2))에 의해
$$
\begin{aligned}
\mathbf{T}_p(\mathbf{T}_l f) &= \mathbf{T}_l(\mathbf{T}_p f) \\
&= \mathbf{T}_l(\lambda f) = \lambda\,\mathbf{T}_l f
\end{aligned}
$$
이다. 따라서 $\mathbf{T}_l f \in W$이다. $\dim_{\mathbb{C}} W = 1$이고 $f \in W$가 영함수가 아니면 $f$ 하나로 된 열은 $W$의 기저이므로, $\mathbf{T}_l f = \mu f$인 복소수 $\mu$가 있다. $f$는 영함수가 아니므로 $\mathbf{T}_l$의 고유벡터이다.
:::

## 예시와 반례

:::example[$\mathbf{\Delta}$에서 $p = 2$, $l = 3$, $n = 2$]
$3 \nmid 2$이므로 (2)의 식에서 남는 항은 둘입니다.
$$
\begin{aligned}
&\boldsymbol{\tau}(12) + 2^{11}\boldsymbol{\tau}(3) \\
&\quad = -370944 + 2048 \cdot 252 \\
&\quad = 145152
\end{aligned}
$$
차례를 바꾸어 셈해도 $\mathbf{T}_3(\mathbf{T}_2\mathbf{\Delta})$의 $q^2$의 계수는 $\mathbf{T}_2\mathbf{\Delta}$의 $q^6$의 계수, 곧 $\boldsymbol{\tau}(12) + 2^{11}\boldsymbol{\tau}(3)$으로 같습니다. $\boldsymbol{\tau}$의 값은 [[ramanujan-tau-function|라마누잔 τ 함수]]의 (3)에 있습니다.
:::

:::counterexample[같은 소수로 당기기와 벌리기]
$q$-전개를 갖는 함수의 계수를 두 칸씩 당기는 일과 벌리는 일은 차례를 바꾸면 결과가 달라질 수 있습니다. $\mathbf{\Delta} = q - 24q^2 + \cdots$를 두 칸씩 벌리면 $q^2 - 24q^4 + \cdots$이고, 이것을 당기면 $\mathbf{\Delta}$로 돌아옵니다. 먼저 당기면 $\boldsymbol{\tau}(1)$이 사라지므로, 다시 벌려도 $q$의 계수가 $0$입니다. 그래서 두 소수가 같을 때의 식은 (2)와 다릅니다.
:::

## 확인 질문

:::check[$\mathbf{T}_p$를 두 번 적용하면 $n$번째 계수는 무엇인가?]
헤케 작용소와 q-전개의 (2)를 두 번 쓰면, $p \nmid n$일 때 $a_{p^2n}(f) + p^{k-1}a_n(f)$이고, $p \mid n$일 때
$$
\begin{aligned}
&a_{p^2n}(f) + 2p^{k-1}a_n(f) \\
&\quad + p^{2(k-1)}a_{n/p^2}(f)
\end{aligned}
$$
입니다. (2)의 식에 $l = p$를 그대로 넣으면 $p \nmid n$일 때 $p^{k-1}a_n(f)$가 두 번 나와서 맞지 않습니다.
:::

:::check[(3)에서 $W$가 $2$차원이면 $W$의 영함수가 아닌 원소는 모두 $\mathbf{T}_l$의 고유벡터인가?]
(3)은 그것을 말하지 않습니다. $\mathbf{T}_l$이 $W$를 $W$로 보낸다는 것까지는 참이지만, $2$차원 공간에서 자기 자신으로의 선형사상은 상수배가 아닐 수 있습니다.
:::
