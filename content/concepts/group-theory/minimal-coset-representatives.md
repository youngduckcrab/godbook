---
title: 매개 부분군의 잉여류와 가장 짧은 대표
title_en: Minimal Coset Representatives
aliases: [가장 짧은 잉여류 대표, 매개 부분군의 잉여류 분해, minimal coset representatives, minimal length coset representatives, parabolic decomposition, distinguished coset representatives]
kind: theorem
field: group-theory
msc: ["20F55"]
level: undergrad
summary: "콕세터 군의 표준 매개 부분군의 잉여류마다 가장 짧은 원소가 꼭 하나 있다. 군의 모든 원소는 가장 짧은 대표와 부분군의 원소의 곱으로 한 가지로만 쓰이고 길이는 더해진다. 부분군의 단순근이 생성하는 부분공간에 놓인 근은 그 부분군의 근뿐이다."
requires: [standard-parabolic-subgroup, length-and-positive-roots, root-system-of-a-coxeter-group, geometric-form-of-a-coxeter-matrix, geometric-representation-is-faithful, coxeter-system, left-coset, lagrange-theorem, well-ordering-principle, injective-surjective-bijective, finite-set]
proof: full
sources:
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "9 Cosets of parabolic subgroups, Lemma 9.7 과 그 다음 문단, p.40"
    checked: original
    note: "출처의 Lemma 9.7 은 잉여류 W_I a 에서 (2)와 (3)에 해당하는 것을 말하고, 가장 짧은 표현을 이어 붙인 낱말에서 글자를 지워 증명한다. 이 항목은 왼쪽 잉여류 wW_I 를 쓰고 근의 부호로 증명한다. 가장 짧은 대표의 집합의 기호 W^I 는 출처와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 경계의 경우를 다시 따졌다. 자기 검토에서 계수가 2 인 근계만의 진술을 아무 계수에 인용한 곳, 출처의 절 번호, 근거 없이 쓴 판정법을 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
표준 매개 부분군 $W_I$, $V_I$, $\Phi_I$는 [[standard-parabolic-subgroup|표준 매개 부분군]], 길이 $\operatorname{len}$은 [[length-and-positive-roots|길이와 뒤집히는 양근]], $\Phi$, $\Phi^+$, $\Phi^-$와 $wv$라는 표기는 [[root-system-of-a-coxeter-group|콕세터 군의 근]], 단순근 $\alpha_i$는 [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]]의 것이다. 왼쪽 잉여류 $wH$와 $G/H$는 [[left-coset|잉여류]]의 것이다. $n$은 $0$ 이상인 정수, $(W; s_1, \dots, s_n)$은 크기가 $n$인 콕세터 행렬의 [[coxeter-system|콕세터 계]]이고 $I \subseteq \{1, \dots, n\}$이다.
$$
\begin{aligned}
W^I = \{u \in W :{} &\text{모든 } i \in I \text{에서} \\
&\operatorname{len}(us_i) > \operatorname{len}(u)\}
\end{aligned}
$$
로 쓴다.

다음이 성립한다.

1. (근으로 쓴 조건) $u \in W$에 대하여 다음 세 조건은 서로 동치이다: (i) $u \in W^I$이다. (ii) 모든 $i \in I$에서 $u\alpha_i \in \Phi^+$이다. (iii) 모든 $\beta \in \Phi^+ \cap V_I$에서 $u\beta \in \Phi^+$이다.
2. (**분해**) $u \in W^I$이고 $v \in W_I$이면 $\operatorname{len}(uv) = \operatorname{len}(u) + \operatorname{len}(v)$이다. 모든 $w \in W$에 대하여 $w = uv$인 $u \in W^I$와 $v \in W_I$의 쌍 $(u, v)$가 정확히 하나 있다.
3. (**가장 짧은 대표**) $u \in W^I$이면 $u$는 $uW_I$에서 길이가 가장 작은 하나뿐인 원소이다. 왼쪽 잉여류마다 $W^I$의 원소가 정확히 하나 있다. 곧 $u$를 $uW_I$로 보내는 함수 $W^I \to W/W_I$는 전단사이다. $W$가 유한군이면 $|W| = |W^I| \cdot |W_I|$이다.
4. (두 단계로 나누기) $I \subseteq K \subseteq \{1, \dots, n\}$이면 $W^K \subseteq W^I$이다. $(a, b)$를 $ab$로 보내는 함수 $W^K \times (W^I \cap W_K) \to W^I$는 전단사이고 $\operatorname{len}(ab) = \operatorname{len}(a) + \operatorname{len}(b)$이다.
5. (왼쪽 꼴) $x \in W$에 대하여 $x^{-1} \in W^I$인 것은 정확히 모든 $i \in I$에서 $\operatorname{len}(s_ix) > \operatorname{len}(x)$일 때이다. 모든 $w \in W$에 대하여 $w = vx$, $v \in W_I$, $x^{-1} \in W^I$인 쌍 $(v, x)$가 정확히 하나 있고, $\operatorname{len}(w) = \operatorname{len}(v) + \operatorname{len}(x)$이다.
6. (**부분공간에 놓인 근**) $\Phi \cap V_I = \Phi_I$이다.
:::

:::english
The standard parabolic subgroup $W_I$, $V_I$, $\Phi_I$, the length $\operatorname{len}$, $\Phi$, $\Phi^+$, $\Phi^-$, the notation $wv$, the simple roots $\alpha_i$, left cosets $wH$ and $G/H$ are as in their entries. $n$ is an integer with $n \ge 0$, $(W; s_1, \dots, s_n)$ is a Coxeter system of a Coxeter matrix of size $n$, and $I \subseteq \{1, \dots, n\}$. We write $W^I = \{u \in W : \operatorname{len}(us_i) > \operatorname{len}(u) \text{ for all } i \in I\}$.

The following hold.

(1) (The condition in terms of roots) For $u \in W$ the following are equivalent: (i) $u \in W^I$; (ii) $u\alpha_i \in \Phi^+$ for all $i \in I$; (iii) $u\beta \in \Phi^+$ for all $\beta \in \Phi^+ \cap V_I$.

(2) (**Decomposition**) If $u \in W^I$ and $v \in W_I$ then $\operatorname{len}(uv) = \operatorname{len}(u) + \operatorname{len}(v)$. For every $w \in W$ there is exactly one pair $(u, v)$ with $u \in W^I$, $v \in W_I$ and $w = uv$.

(3) (**Shortest representatives**) If $u \in W^I$ then $u$ is the only element of smallest length in $uW_I$. Every left coset contains exactly one element of $W^I$. That is, the map $W^I \to W/W_I$ sending $u$ to $uW_I$ is a bijection. If $W$ is a finite group then $|W| = |W^I| \cdot |W_I|$.

(4) (Two steps) If $I \subseteq K \subseteq \{1, \dots, n\}$ then $W^K \subseteq W^I$. The map $W^K \times (W^I \cap W_K) \to W^I$ sending $(a, b)$ to $ab$ is a bijection, and $\operatorname{len}(ab) = \operatorname{len}(a) + \operatorname{len}(b)$.

(5) (Left version) For $x \in W$, $x^{-1} \in W^I$ if and only if $\operatorname{len}(s_ix) > \operatorname{len}(x)$ for all $i \in I$. For every $w \in W$ there is exactly one pair $(v, x)$ with $w = vx$, $v \in W_I$ and $x^{-1} \in W^I$, and $\operatorname{len}(w) = \operatorname{len}(v) + \operatorname{len}(x)$.

(6) (**Roots in the subspace**) $\Phi \cap V_I = \Phi_I$.
:::

## 직관

카드 다섯 장을 왼손에 셋, 오른손에 둘 나누어 들었습니다. 각 손의 카드를 순서대로 정리해 둔 뒤 두 손의 카드를 한 줄로 섞어 끼웁니다. 다섯 장의 어떤 순서도 "손마다 순서를 정하기"와 "섞어 끼우기"의 두 단계로 한 가지로만 만들어집니다. 첫 단계가 $W_I$의 원소이고, 둘째 단계가 $W^I$의 원소입니다. 섞어 끼울 때 같은 손의 카드끼리는 앞뒤가 바뀌지 않는다는 것이 $W^I$의 조건입니다.

(2)는 두 단계에서 든 수고가 낭비 없이 더해진다고 말합니다. 앞 단계에서 한 일을 뒤 단계가 되돌리지 않습니다. 근으로 보면 까닭이 분명합니다. $u \in W^I$는 $V_I$에 놓인 양근을 모두 양근으로 보냅니다. 그래서 $W_I$ 안에서 글자를 하나 붙여 길이가 늘었다면, 앞에 $u$가 있어도 똑같이 늡니다.

잉여류마다 대표를 하나씩 고르는 일은 보통 마음대로 하는 일입니다. 여기서는 길이가 대표를 골라 줍니다. 그래서 군의 크기를 세거나 길이로 다항식을 만들 때 $W$의 일을 $W^I$와 $W_I$의 일로 나눌 수 있습니다.

## 증명

:::idea
$u\alpha_i$의 부호가 길이의 변화를 정한다는 것만 씁니다. $W_I$의 낱말을 글자 하나씩 붙여 가며 길이가 늘 때마다 $u$를 앞에 붙인 쪽도 느는지 봅니다. (6)은 근을 $W_I$의 원소로 옮겨, 단순근 하나의 배수로 몰아넣습니다.
:::

:::hint
$v' \in W_I$이고 $v'\alpha_i$가 양근($i \in I$)이면 $v'\alpha_i$의 계수는 $I$ 바깥에서 모두 $0$입니다. 여기에 $u$를 작용시키면 어떤 벡터들의 $0$ 이상의 배수의 합인가요?
:::

:::hint
(6)에서 근 $\gamma \in V_I$를 $\gamma = w\alpha_j$로 쓰고 $w = vx$로 나누세요. $\delta = v^{-1}\gamma$는 아직 $V_I$에 있고 $x^{-1}\delta = \alpha_j$입니다. $x^{-1}$은 $V_I$의 양근의 부호를 바꾸지 않습니다.
:::

:::proof
**(1)** 길이와 뒤집히는 양근의 (2)에 의해 (i)과 (ii)는 같은 말이다. $i \in I$이면 $\alpha_i \in \Phi^+ \cap V_I$이므로 (iii)이면 (ii)이다. (ii)를 가정하고 $\beta \in \Phi^+ \cap V_I$라 하자. $\beta$는 $\alpha_i$($i \in I$)의 $0$ 이상의 계수로 된 일차결합이므로 $u\beta$는 양근 $u\alpha_i$의 $0$ 이상의 계수로 된 일차결합이다. 따라서 근 $u\beta$의 계수는 모두 $0$ 이상이고 $u\beta \in \Phi^+$이다.

**(2)** $u \in W^I$라 하고, $v \in W_I$의 길이 $q$에 대한 귀납법으로 $\operatorname{len}(uv) = \operatorname{len}(u) + q$를 보인다. $q = 0$이면 $v = 1$이다. $q \ge 1$이고 $q - 1$에서 성립한다고 하자. $v$의 가장 짧은 낱말의 마지막 글자를 $i$라 하면 표준 매개 부분군의 (2)에 의해 $i \in I$이고, $v = v's_i$, $v' \in W_I$, $\operatorname{len}(v') = q - 1$이다. $\operatorname{len}(v's_i) = \operatorname{len}(v') + 1$이므로 $v'\alpha_i \in \Phi^+$이고, $v'\alpha_i \in \Phi_I \subseteq V_I$이므로(표준 매개 부분군의 (4)) (1)에 의해 $uv'\alpha_i \in \Phi^+$이다. 그러므로 길이와 뒤집히는 양근의 (2)와 귀납 가정에 의해
$$
\begin{aligned}
\operatorname{len}(uv) &= \operatorname{len}(uv's_i) \\
&= \operatorname{len}(uv') + 1 \\
&= \operatorname{len}(u) + q
\end{aligned}
$$
이다.

$w \in W$라 하자. $wW_I$의 원소의 길이 가운데 가장 작은 것이 있으므로([[well-ordering-principle|자연수의 정렬성]]) 그 길이를 갖는 $u \in wW_I$를 잡는다. $i \in I$이면 $us_i \in wW_I$이므로 $\operatorname{len}(us_i) \ge \operatorname{len}(u)$이고, 두 길이는 $1$만큼 다르므로(길이와 뒤집히는 양근의 (1)의 (iii)) $\operatorname{len}(us_i) > \operatorname{len}(u)$이다. 곧 $u \in W^I$이고 $w = uv$인 $v \in W_I$가 있다.

$u, u' \in W^I$, $v, v' \in W_I$이고 $uv = u'v'$이라 하자. $z = vv'^{-1} \in W_I$라 하면 $u' = uz$이고 $u = u'z^{-1}$이다. 앞에서 보인 것에 의해 $\operatorname{len}(u') = \operatorname{len}(u) + \operatorname{len}(z)$이고 $\operatorname{len}(u) = \operatorname{len}(u') + \operatorname{len}(z^{-1})$이므로 $\operatorname{len}(z) = 0$이다. 따라서 $z = 1$, $u = u'$, $v = v'$이다.

**(3)** $uW_I$의 원소는 $uv$($v \in W_I$)이고 (2)에 의해 길이가 $\operatorname{len}(u) + \operatorname{len}(v)$이다. 이것이 $\operatorname{len}(u)$ 이하인 것은 $v = 1$일 때뿐이다. 잉여류 $wW_I$에 속하는 $W^I$의 원소가 정확히 하나라는 것은 (2)이다. $W$가 유한군이면 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|W| = |W/W_I| \cdot |W_I| = |W^I| \cdot |W_I|$이다.

**(4)** $W^K \subseteq W^I$는 정의에서 바로 나온다. $a \in W^K$, $b \in W^I \cap W_K$이면 (2)를 $K$에 써서 $\operatorname{len}(ab) = \operatorname{len}(a) + \operatorname{len}(b)$이고, $i \in I$이면 $bs_i \in W_K$이므로
$$
\begin{aligned}
\operatorname{len}(abs_i) &= \operatorname{len}(a) + \operatorname{len}(bs_i) \\
&> \operatorname{len}(a) + \operatorname{len}(b) \\
&= \operatorname{len}(ab)
\end{aligned}
$$
이다. 따라서 $ab \in W^I$이다. 단사인 것은 $K$에 대한 (2)의 유일성이다. $w \in W^I$라 하고 $K$에 대한 (2)로 $w = ab$, $a \in W^K$, $b \in W_K$라 쓰자. $i \in I$이면 $\operatorname{len}(a) + \operatorname{len}(bs_i) = \operatorname{len}(ws_i) > \operatorname{len}(w) = \operatorname{len}(a) + \operatorname{len}(b)$이므로 $b \in W^I$이다. 따라서 전사이다.

**(5)** $\operatorname{len}(x^{-1}s_i) = \operatorname{len}(s_ix)$이고 $\operatorname{len}(x^{-1}) = \operatorname{len}(x)$이므로 첫 문장이 성립한다. 나머지는 $w^{-1} = x^{-1}v^{-1}$에 (2)를 쓴 것이다.

**(6)** $\Phi_I \subseteq \Phi \cap V_I$는 표준 매개 부분군의 (4)이다. $\gamma \in \Phi \cap V_I$라 하고 $\gamma = w\alpha_j$($w \in W$, $1 \le j \le n$)로 쓰자. (5)에 의해 $w = vx$, $v \in W_I$, $x^{-1} \in W^I$로 쓰고 $u = x^{-1}$, $\delta = v^{-1}\gamma$라 하자. 표준 매개 부분군의 (4)에 의해 $\delta \in \Phi \cap V_I$이고, $\delta = x\alpha_j$이므로 $u\delta = \alpha_j$이다. $\delta \in \Phi^-$이면 $-\delta \in \Phi^+ \cap V_I$이므로 (1)에 의해 $-\alpha_j = u(-\delta) \in \Phi^+$가 되어 모순이다. 따라서 $\delta \in \Phi^+$이고 $\delta = \sum_{i \in I} c_i\alpha_i$, $c_i \ge 0$이다. $\delta \ne 0$이므로 $c_l > 0$인 $l \in I$가 있다. 그러면
$$
\alpha_j = \sum_{i \in I} c_i\,(u\alpha_i)
$$
이고 $u\alpha_i$는 모두 양근이다. $r \ne j$이면 왼쪽의 $\alpha_r$의 계수가 $0$이고 오른쪽의 각 항의 계수는 $0$ 이상이므로, $c_l > 0$에서 $u\alpha_l$의 $\alpha_r$의 계수는 $0$이다. 곧 $u\alpha_l$은 $\alpha_j$의 배수인 양근이므로 콕세터 군의 근의 (2)에 의해 $u\alpha_l = \alpha_j = u\delta$이고 $\delta = \alpha_l$이다. 따라서 $\gamma = v\alpha_l \in \Phi_I$이다.
:::

## 예시와 반례

:::example[두 손의 카드를 섞어 끼우기]
$S_4$의 생성원 $s_i$를 $i$와 $i + 1$을 바꾸는 호환이라 하고 $I = \{1, 3\}$이라 합시다. $\operatorname{len}(us_i) > \operatorname{len}(u)$인 것은 정확히 $u(i) < u(i + 1)$일 때이므로 $W^I$는 $u(1) < u(2)$이고 $u(3) < u(4)$인 치환 전체입니다. 값의 열로 쓰면 다음 여섯입니다.

| $u$의 값 | 길이 | 가장 짧은 낱말 |
|---|---|---|
| $1, 2, 3, 4$ | $0$ | (글자 없음) |
| $1, 3, 2, 4$ | $1$ | $2$ |
| $1, 4, 2, 3$ | $2$ | $3\,2$ |
| $2, 3, 1, 4$ | $2$ | $1\,2$ |
| $2, 4, 1, 3$ | $3$ | $1\,3\,2$ |
| $3, 4, 1, 2$ | $4$ | $2\,1\,3\,2$ |

$|W_I| = 4$이고 $6 \cdot 4 = 24 = |S_4|$입니다.
:::

:::example[생성원이 둘인 군]
$m(1, 2) = 4$이고 $I = \{1\}$이면 $W^I = \{1, s_2, s_1s_2, s_2s_1s_2\}$입니다. 가장 짧은 낱말 가운데 $1$로 끝나는 것이 없는 원소들이고, $8 / 2 = 4$개입니다. $s_1s_2s_1s_2$는 $2$로 끝나는 가장 짧은 낱말을 갖지만 $s_2s_1s_2s_1$과도 같아서 $s_1$을 곱하면 짧아지므로 들지 않습니다.
:::

:::counterexample[곱하는 쪽을 바꾸면 길이가 더해지지 않는다]
$u \in W^I$, $v \in W_I$일 때 $\operatorname{len}(vu)$는 $\operatorname{len}(u) + \operatorname{len}(v)$보다 작을 수 있습니다. $m(1, 2) = 3$, $I = \{1\}$이면 $u = s_1s_2 \in W^I$이고 $v = s_1$입니다. $uv = s_1s_2s_1$의 길이는 $3$이지만 $vu = s_2$의 길이는 $1$입니다.
:::

:::counterexample[아무 부분군에나 가장 짧은 대표가 하나인 것은 아니다]
$m(1, 2) = 3$이고 $H = \{1, s_1s_2, s_2s_1\}$이라 합시다. 잉여류 $s_1H = \{s_1, s_2, s_1s_2s_1\}$에는 길이가 $1$인 원소가 둘 있습니다. $H$는 생성원의 일부로 만든 부분군이 아닙니다.
:::

## 확인 질문

:::check[$W^I = W$인 것과 $W^I = \{1\}$인 것은 각각 언제인가?]
$W^I = W$이면 $i \in I$에서 $\operatorname{len}(s_is_i) = 0 < \operatorname{len}(s_i)$이므로 $s_i \notin W^I$가 되어 모순입니다. 따라서 $I = \emptyset$일 때뿐이고, 그때는 조건이 없으므로 실제로 $W^I = W$입니다. $W^I = \{1\}$이면 (2)에 의해 $W = W_I$이고, 이것은 $I = \{1, \dots, n\}$일 때뿐입니다.
:::

:::check[$S_5$에서 $I = \{1, 2, 4\}$일 때 $W^I$의 원소는 몇 개인가?]
$W_I$의 원소가 $3! \cdot 2! = 12$개이므로 $120 / 12 = 10$개입니다. 다섯 자리 가운데 왼손의 카드 셋이 들어갈 자리를 고르는 방법의 수입니다.
:::
