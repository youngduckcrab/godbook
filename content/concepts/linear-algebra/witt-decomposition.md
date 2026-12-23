---
title: 비트 분해
title_en: Witt Decomposition
aliases: [비트 분해 정리, 비트 지표, 비등방 부분, Witt decomposition, Witt index, anisotropic part]
kind: theorem
field: linear-algebra
msc: ["11E04", "11E81", "15A63"]
level: undergrad
summary: 비퇴화 이차형식은 쌍곡평면 몇 개와 비등방인 이차형식 하나로 쪼개진다. 쌍곡평면의 개수는 하나로 정해지고, 남은 비등방인 조각은 동치인 것을 같게 볼 때 하나로 정해진다. 유일성은 비트의 소거 정리에서 나온다.
proof: full
requires: [field, characteristic-of-a-ring, dimension-over-a-field, span-and-independence-over-a-field, strong-induction, quadratic-form-over-a-field, equivalent-quadratic-forms, nondegenerate-quadratic-form, orthogonality-for-a-quadratic-form, diagonalization-of-quadratic-forms, quadratic-form-over-a-field-examples, isotropic-quadratic-form, hyperbolic-plane, witt-cancellation-theorem]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "1.4절 Witt’s Theorems and the Witt Group, Corollary 1.46, Definition 1.47, p.17, Theorem 1.48, Definition 1.49, Lemma 1.50, p.18, Definition and Theorem 1.51, p.18–19"
    checked: original
    note: "Theorem 1.48 이 이 정리이다. 출처는 표수가 2 인 체와 퇴화하는 공간까지 다루어 모든 벡터와 직교하는 벡터 전체(radical)인 조각을 하나 더 두고, 이 항목은 비퇴화인 경우만 진술한다. 출처는 Witt index 를 값이 모두 0 이고 regularly embedded 인 극대 부분공간의 차원으로 정의하고(Definition 1.47) 그것이 떼어 낼 수 있는 쌍곡평면의 가장 큰 개수와 같다고 적는다(Corollary 1.46). 이 항목은 쌍곡평면의 개수로 정의한다. 유일성을 소거 정리에서 얻는 것은 같다. 출처의 anisotropic kernel(Definition 1.49)이 이 항목의 비등방 부분이다. Lemma 1.50 은 비퇴화인 공간과 부호를 바꾼 것을 이어 붙이면 hyperbolic 이라는 것이고, 예시 '남는 것이 없는 분해' 의 이차형식이 그런 꼴이다. Definition and Theorem 1.51 은 체 위에서 비트 군의 류마다 비등방인 공간이 하나로 정해진다는 것으로 (4)와 겹친다."
  - ref: chebolu-et-al-witt-cancellation
    loc: "5절 What is the Witt ring of quadratic forms?, p.9"
    checked: original
    note: "출처는 쌍곡평면을 되풀이해 떼어 내어 분해를 얻고, 쌍곡평면의 개수와 비등방인 조각의 동치류가 소거 정리로 하나로 정해진다고 적는다((1), (2)). 이 항목의 증명의 길과 같다. 출처는 비등방인 조각이 동치인 두 공간을 similar 라 하며, 비트 지표까지 같아야 하는 (4)의 동치와 다른 관계이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$는 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]이고 $F^{\times}$는 $F$의 $0$이 아닌 원소 전체이다. $V$는 $F$ 위의 유한차원 벡터공간이고 $q$는 $V$ 위의 비퇴화 이차형식이며 $n = \dim_F V$이다. $V = \{0_V\}$여도 된다. 유한차원과 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]], 이차형식과 제한 $q|_W$는 [[quadratic-form-over-a-field|체 위의 이차형식]], 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], 비퇴화는 [[nondegenerate-quadratic-form|비퇴화 이차형식]], $\operatorname{Orth}_q(W)$는 [[orthogonality-for-a-quadratic-form|이차형식에 관한 직교와 쪼개기]], 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]], 등방과 비등방은 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 것이다.

정수 $m \ge 1$에 대하여 $1, -1$을 $m$번 되풀이한 길이 $2m$인 열 $1, -1, \dots, 1, -1$을 계수로 하는 대각형을 이 항목에서 $H_m$으로 쓴다. $H_1 = \mathsf{q}[1, -1]$이다.

**비트 분해.** 정수 $m \ge 0$과 $V$의 [[span-and-independence-over-a-field|부분공간]] $W$의 쌍 $(m, W)$가 $q$의 **비트 분해**(Witt decomposition)인 것은 정확히 다음 두 조건을 만족할 때이다.

- $m = 0$이면 $W = \{0_V\}$이고, $m \ge 1$이면 $q|_W$는 $H_m$과 동치이다.
- $q$를 $\operatorname{Orth}_q(W)$로 제한한 것은 비등방이다.

그러면 $\dim_F W = 2m$이고 $\dim_F \operatorname{Orth}_q(W) = n - 2m$이다. 따라서 $2m \le n$이다. $n = 2m$이면 $\operatorname{Orth}_q(W) = \{0_V\}$이고 둘째 조건은 저절로 성립한다.

다음이 성립한다.

1. (존재) $q$의 비트 분해가 있다.
2. (유일성) $(m, W)$와 $(m', W')$이 $q$의 비트 분해이면 $m = m'$이고, $q$를 $\operatorname{Orth}_q(W)$로 제한한 것과 $\operatorname{Orth}_q(W')$으로 제한한 것은 동치이다. 이 $m$을 $q$의 **비트 지표**(Witt index)라 하고, $q$를 $\operatorname{Orth}_q(W)$로 제한한 것을 $q$의 **비등방 부분**이라 한다. 비등방 부분은 동치인 것을 같게 볼 때 하나이다.
3. (대각형) $n \ge 1$이고 $q$의 비트 지표가 $m$이라 하자.
   - (i) $n = 2m$이면 $q$는 $H_m$과 동치이다.
   - (ii) $n > 2m$이면, $\mathsf{q}[c_1, \dots, c_{n-2m}]$이 비등방이고 $q$가 $1, -1$을 $m$번 되풀이한 뒤에 $c_1, \dots, c_{n-2m}$을 이어 붙인 열을 계수로 하는 대각형과 동치인 $c_1, \dots, c_{n-2m} \in F^{\times}$가 있다.
4. (판정) $q$가 비등방인 것은 정확히 $q$의 비트 지표가 $0$일 때이다. $q'$이 $F$ 위의 유한차원 벡터공간 $V'$ 위의 비퇴화 이차형식이면, $q$와 $q'$이 동치인 것은 정확히 비트 지표가 같고 비등방 부분이 서로 동치일 때이다.
:::

:::english
Let $F$ be a field whose characteristic is not $2$, and let $F^{\times}$ be the set of nonzero elements of $F$. Let $V$ be a finite-dimensional vector space over $F$, let $q$ be a nondegenerate quadratic form on $V$, and let $n = \dim_F V$. The case $V = \{0_V\}$ is allowed.

For an integer $m \ge 1$, in this entry $H_m$ denotes the diagonal form whose coefficients are the sequence $1, -1, \dots, 1, -1$ of length $2m$ obtained by repeating $1, -1$ exactly $m$ times. Thus $H_1 = \mathsf{q}[1, -1]$.

**Witt decomposition.** A pair $(m, W)$ of an integer $m \ge 0$ and a subspace $W$ of $V$ is a **Witt decomposition** of $q$ if and only if the following two conditions hold.

- If $m = 0$ then $W = \{0_V\}$, and if $m \ge 1$ then $q|_W$ is equivalent to $H_m$.
- The restriction of $q$ to $\operatorname{Orth}_q(W)$ is anisotropic.

Then $\dim_F W = 2m$ and $\dim_F \operatorname{Orth}_q(W) = n - 2m$. Hence $2m \le n$. If $n = 2m$, then $\operatorname{Orth}_q(W) = \{0_V\}$ and the second condition holds automatically.

The following hold.

1. (Existence) $q$ has a Witt decomposition.
2. (Uniqueness) If $(m, W)$ and $(m', W')$ are Witt decompositions of $q$, then $m = m'$, and the restrictions of $q$ to $\operatorname{Orth}_q(W)$ and to $\operatorname{Orth}_q(W')$ are equivalent. This $m$ is called the **Witt index** of $q$, and the restriction of $q$ to $\operatorname{Orth}_q(W)$ is called the **anisotropic part** of $q$. The anisotropic part is unique when equivalent forms are regarded as the same.
3. (Diagonal forms) Let $n \ge 1$ and let $m$ be the Witt index of $q$.
   - (i) If $n = 2m$, then $q$ is equivalent to $H_m$.
   - (ii) If $n > 2m$, then there are $c_1, \dots, c_{n-2m} \in F^{\times}$ such that $\mathsf{q}[c_1, \dots, c_{n-2m}]$ is anisotropic and $q$ is equivalent to the diagonal form whose coefficients are $1, -1$ repeated $m$ times followed by $c_1, \dots, c_{n-2m}$.
4. (Criteria) $q$ is anisotropic if and only if the Witt index of $q$ is $0$. If $q'$ is a nondegenerate quadratic form on a finite-dimensional vector space $V'$ over $F$, then $q$ and $q'$ are equivalent if and only if their Witt indices are equal and their anisotropic parts are equivalent.
:::

## 직관

비퇴화이고 등방인 이차형식에서는 쌍곡평면 하나를 떼어 낼 수 있습니다. 남은 조각도 비퇴화이므로 그것이 다시 등방이면 또 떼어 냅니다. 한 번에 차원이 $2$씩 줄어들므로 이 일은 끝나고, 끝에는 비등방인 조각이 남습니다. 이것이 존재입니다.

쌍곡평면은 체가 무엇이든 모양이 하나뿐이므로 이차형식의 특징은 남은 조각에 담깁니다. 그런데 떼어 내는 순서와 방법이 여러 가지이므로, 다르게 떼어 내면 다른 조각이 남지 않을까 걱정됩니다. 부분공간 $W$는 실제로 여러 가지일 수 있습니다. 그러나 비트의 소거 정리에 의해, 같은 개수의 쌍곡평면을 떼어 냈다면 남은 조각끼리는 동치입니다. 개수가 다를 수 없는 까닭도 소거입니다. 한쪽이 더 많이 떼어 냈다면 공통인 개수를 지웠을 때 한쪽은 비등방이고 다른 쪽은 쌍곡평면을 품으므로 어긋납니다.

## 증명

:::idea
존재는 쌍곡평면을 하나 떼어 내고 남은 조각의 차원에 강한 귀납법을 쓴다. 유일성은 두 분해에서 같은 개수의 쌍곡평면을 비트의 소거 정리로 지워 얻는다.
:::

:::hint
$m < m'$이라 하자. $W'$에서 쌍곡평면 $m$개에 해당하는 부분공간을 잡고 소거하면 어떤 두 이차형식이 동치가 되는가? 그 가운데 하나는 등방인가?
:::

:::proof
"쪼개기의 ($n$)", "대각화의 ($n$)", "소거의 ($n$)"은 차례로 [[orthogonality-for-a-quadratic-form|이차형식에 관한 직교와 쪼개기]], [[diagonalization-of-quadratic-forms|이차형식의 대각화]], [[witt-cancellation-theorem|비트의 소거 정리]]의 번호이다.

**차원.** $(m, W)$가 비트 분해이면 $\dim_F W = 2m$이다($m \ge 1$이면 [[equivalent-quadratic-forms|이차형식의 동치]]의 (3)의 (i)). $H_m$은 비퇴화이고(대각화의 (1)의 (ii)) $\{0_V\}$ 위의 이차형식도 비퇴화이므로([[nondegenerate-quadratic-form|비퇴화 이차형식]]의 (1)의 (ii)) $q|_W$는 비퇴화이다. 쪼개기의 (2)에 의해 $\dim_F \operatorname{Orth}_q(W) = n - 2m$이다. $\{0_V\}$ 위의 이차형식은 비등방이다.

**(1)** $n$에 대한 [[strong-induction|강한 귀납법]]을 쓴다. $n \ge 0$이고 차원이 $n$보다 작은 모든 공간의 비퇴화 이차형식에 비트 분해가 있다고 하자($n = 0$이면 가정할 것이 없다). $q$가 비등방이면 $(0, \{0_V\})$이 비트 분해이다($\operatorname{Orth}_q(\{0_V\}) = V$). $n = 0$일 때는 늘 이 경우이다.

$q$가 등방이라 하자. [[hyperbolic-plane|이차형식의 쌍곡평면]]의 (3)의 (i)에 의해 $q|_{W_0}$이 $H_1$과 동치인 $2$차원 부분공간 $W_0$이 있다. $V_1 = \operatorname{Orth}_q(W_0)$과 $q_1 = q|_{V_1}$에 대하여, 쪼개기의 (2)와 (4)에 의해 $\dim_F V_1 = n - 2$이고 $q_1$은 비퇴화이다. 귀납 가정에 의해 $q_1$의 비트 분해 $(m_1, W_1)$이 있다. $W = W_0 + W_1$, $m = m_1 + 1$로 두자.

$W_1 \subseteq V_1 = \operatorname{Orth}_q(W_0)$이고 $W_0 \cap W_1 \subseteq W_0 \cap V_1 = \{0_V\}$이다. $m_1 = 0$이면 $W = W_0$이다. $m_1 \ge 1$이면 $q|_W$에 대각화의 (5)의 (i)을 $W_0$, $W_1$로 써서 $q|_W$가 $H_m$과 동치임을 얻는다. $v \in V$가 $W$의 모든 원소와 $q$에 관하여 직교하는 것은 정확히 $W_0$의 모든 원소와 $W_1$의 모든 원소와 $q$에 관하여 직교할 때이므로
$$
\operatorname{Orth}_q(W) = \operatorname{Orth}_{q_1}(W_1)
$$
이다. $q$를 이 부분공간으로 제한한 것은 $q_1$을 제한한 것과 같으므로 비등방이다. 따라서 $(m, W)$는 $q$의 비트 분해이다.

**(2)** $m \le m'$이라 해도 된다. $m = m'$이면 $q|_W$와 $q|_{W'}$은 비퇴화이고 서로 동치이므로($m = 0$이면 둘 다 $\{0_V\}$ 위의 이차형식이고, $m \ge 1$이면 둘 다 $H_m$과 동치이다) 소거의 (3)을 $q' = q$로 쓰면 된다.

$m < m'$이라 하자. $q(Tx) = H_{m'}(x)$인 동형사상 $T : F^{2m'} \to W'$을 잡고, $W''$을 $T(e_1), \dots, T(e_{2m})$이 생성하는 부분공간이라 하자($m = 0$이면 $W'' = \{0_V\}$이다). $m \ge 1$이면 대각화의 (5)의 (ii)에 의해 $H_{m'}$을 $\operatorname{span}_F(e_1, \dots, e_{2m})$으로 제한한 것은 $H_m$과 동치이고, $T$로 옮기면 $q|_{W''}$이 $H_m$과 동치이다. 따라서 $q|_W$와 $q|_{W''}$은 비퇴화이고 서로 동치이므로, 소거의 (3)에 의해 $q$를 $\operatorname{Orth}_q(W)$로 제한한 것과 $\operatorname{Orth}_q(W'')$으로 제한한 것은 동치이다.

$v = T(e_{2m+1} + e_{2m+2})$라 하자. $T$가 단사이므로 $v \ne 0_V$이고, $q(v) = 1 + (-1) = 0$이다. $H_{m'}$은 대각형이므로 $e_{2m+1} + e_{2m+2}$는 $e_1, \dots, e_{2m}$과 $H_{m'}$에 관하여 직교하고, 이차형식의 동치의 (2)에 의해 $v \in \operatorname{Orth}_q(W'')$이다. 따라서 $q$를 $\operatorname{Orth}_q(W'')$으로 제한한 것은 등방이다. $\operatorname{Orth}_q(W)$로 제한한 것은 비등방이므로 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 (1)의 (i)에 어긋난다.

**(3)** $(m, W)$가 $q$의 비트 분해이고 $U = \operatorname{Orth}_q(W)$라 하자. $n = 2m$이면 $U = \{0_V\}$이고 쪼개기의 (2)에 의해 $W = V$이다($n \ge 1$이므로 $m \ge 1$이다). $n > 2m$이면 $q|_U$는 비퇴화이므로(쪼개기의 (4)) 대각화의 (2)의 (ii)와 (1)의 (ii)에 의해 계수가 모두 $F^{\times}$에 속하는 $\mathsf{q}[c_1, \dots, c_{n-2m}]$과 동치이고, 이것은 비등방이다. $m = 0$이면 $U = V$이다. $m \ge 1$이면 대각화의 (5)의 (i)을 쓴다.

**(4)** $q$가 비등방이면 $(0, \{0_V\})$이 비트 분해이므로 비트 지표는 $0$이다. 비트 지표가 $0$이면 비등방 부분은 $\operatorname{Orth}_q(\{0_V\}) = V$에서의 $q$이므로 $q$는 비등방이다.

$(m, W)$와 $(m', W')$이 $q$와 $q'$의 비트 분해라 하자. $q$와 $q'$이 동치이면 $q(Tx) = q'(x)$인 동형사상 $T : V' \to V$가 있다. $\{Tx : x \in W'\}$을 $W''$이라 하면 쪼개기의 (6)에 의해 $(m', W'')$은 $q$의 비트 분해이고, $q$를 $\operatorname{Orth}_q(W'')$으로 제한한 것은 $q'$의 비등방 부분과 동치이다. (2)에 의해 $m = m'$이고 비등방 부분끼리 동치이다. 거꾸로 $m = m'$이고 비등방 부분이 동치이면 $q|_W$와 $q'|_{W'}$도 동치이므로 쪼개기의 (7)에 의해 $q$와 $q'$은 동치이다.
:::

## 예시와 반례

:::example[유리수에서 비트 지표가 1 인 세 변수의 이차형식]
$\mathbb{Q}$에서 $\mathsf{q}[1, 1, -2]$는 $(1, 1, 1)$에서 값이 $0$이므로 등방이고, 차원이 $3$이므로 $2m \le 3$에서 비트 지표는 $1$입니다. (3)의 (ii)에 의해 $\mathsf{q}[1, -1, c]$와 동치이고, 행렬식을 견주면 $c$는 $2$에 $0$이 아닌 유리수의 제곱을 곱한 것입니다. 비등방 부분은 $\mathsf{q}[2]$와 동치입니다.
:::

:::example[남는 것이 없는 분해]
$c \in F^{\times}$이면 $\mathsf{q}[c, c, -c, -c]$는 계수의 자리를 바꾸면 $\mathsf{q}[c, -c, c, -c]$이고 $\mathsf{q}[c, -c]$는 $\mathsf{q}[1, -1]$과 동치입니다. 따라서 $H_2$와 동치이고 비트 지표는 $2$입니다. 비등방 부분은 $\{0_V\}$ 위의 이차형식입니다.
:::

:::counterexample[비등방인 조각의 부분공간은 여럿일 수 있다]
$\mathbb{Q}$에서 $q = \mathsf{q}[1, 1, -1]$이라 합시다. $W = \operatorname{span}_{\mathbb{Q}}(e_1, e_3)$과 $W' = \operatorname{span}_{\mathbb{Q}}(e_2, e_3)$은 둘 다 비트 분해를 주지만 $\operatorname{Orth}_q(W) = \operatorname{span}_{\mathbb{Q}}(e_2)$와 $\operatorname{Orth}_q(W') = \operatorname{span}_{\mathbb{Q}}(e_1)$은 다른 부분공간입니다. 두 제한은 모두 $\mathsf{q}[1]$과 동치입니다.
:::

:::counterexample[퇴화한 이차형식]
$F$ 위의 $1$차원 이차형식 $\mathsf{q}[0]$은 등방이지만 $2$차원 부분공간이 없으므로 쌍곡평면을 떼어 낼 수 없습니다. 이 항목의 조건을 만족하는 $(m, W)$가 없으므로 비퇴화라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_3$에서 $\mathsf{q}[1, 1]$과 $\mathsf{q}[1, 2]$의 비트 지표는 얼마인가?]
[[quadratic-form-over-a-field-examples|체 위의 이차형식의 예]]의 (3)의 (ii)에 의해 $\mathsf{q}[1, 1]$은 비등방이므로 $0$입니다. $\mathsf{q}[1, 2]$는 등방이고 $2 = -1$이므로 $H_1$이고, 비트 지표는 $1$입니다.
:::

:::check[$5$차원의 비퇴화 이차형식의 비트 지표가 가질 수 있는 값은?]
$2m \le 5$이므로 $0$, $1$, $2$ 가운데 하나입니다. 비등방 부분의 차원은 차례로 $5$, $3$, $1$입니다. 어떤 값이 실제로 나오는지는 체에 따라 다릅니다.
:::
