---
title: 초월 원소를 붙인 체의 로그 미분
title_en: Logarithmic Derivatives in a Transcendental Extension
aliases: [로젠리히트의 보조정리, 로그나 지수를 붙인 체에서 로그 미분의 합, Rosenlicht's lemma]
kind: theorem
field: field-theory
msc: ["12H05"]
level: undergrad
summary: 로그형이나 지수형 원소 t 를 붙인 체에서 로그 미분의 일차결합과 한 원소의 미분을 더한 것이 t 의 다항식이면, 미분한 원소에는 극이 없고 로그 미분의 원소는 밑체의 원소에 t 의 거듭제곱을 곱한 것으로 바꿀 수 있다. 합이 밑체의 원소이면 식 전체가 밑체로 내려온다.
requires: [derivation-of-a-ring, differential-constants, partial-fractions-over-a-field, order-at-an-irreducible-polynomial, logarithmic-and-exponential-elements, rationally-independent-coefficients, characteristic-of-a-ring]
proof: full
sources:
  - ref: kumbhakar-srinivasan-liouville-theorem
    loc: "2절, Proposition 2.5, p. 6"
    checked: original
    note: "출처는 계수가 밑체에 속하고 유리수 위에서 일차독립이며 t′ 이나 t′/t 가 밑체에 속하고 상수체가 같을 때의 결론을 진술하고, 증명은 Rosenlicht의 논문(Ros68)의 보조정리를 인용한다. (2)와 (3)이 그 결론이고, 여기서는 기약 다항식에서의 차수를 비교해 증명한다. 출처는 t′/t 가 밑체에 속할 때에도 합이 t 의 다항식이라고 가정하고, (3)은 t 의 음의 거듭제곱이 들어 있는 합까지 다룬다. (4)와 (5)는 계수가 상수일 때 일차독립의 가정을 없앤 꼴이다."
  - ref: khovanskii-comments-on-ritt
    loc: "2.3.4절, pp. 11–14"
    checked: original
    note: "출처는 초월적인 경우를 확대의 자기동형으로 이루어진 리 군이 하는 일로 다룬다. 이 항목은 그 방법을 쓰지 않는다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 증명 순서의 순환 확인)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분체와 로그 미분은 [[derivation-of-a-ring|환의 미분]], $\operatorname{Const}$는 [[differential-constants|미분 상수]]의 것이고, 로그형 원소, 지수형 원소, 새 상수가 없다는 말과 $K[t, t^{-1}]$은 [[logarithmic-and-exponential-elements|로그형 원소와 지수형 원소]]의 것이다. $\operatorname{ord}_p$와 "$p$에서 극이 없다"는 [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]], 유리수 위에서 일차독립은 [[rationally-independent-coefficients|로그 미분의 합의 계수를 고르기]]의 것이다.

$K$가 [[characteristic-of-a-ring|표수]]가 $0$인 미분체이고 $C = \operatorname{Const}(K)$라 하자. $t$는 $K$ 위의 로그형 원소이거나 지수형 원소이고 $K(t)$에 새 상수가 없다고 하자. 로그형일 때는 $b = t'$, 지수형일 때는 $b = \dfrac{t'}{t}$으로 둔다($t$가 둘 다이면 새 상수가 있으므로 둘 가운데 하나만 성립한다). $r \ge 0$이고 $c_1, \dots, c_r \in K$이며 $u_1, \dots, u_r, v \in K(t)$이고 모든 $u_i \ne 0$이라 하자.
$$
h = \sum_{i=1}^{r} c_i\frac{u_i'}{u_i} + v'
$$
로 둔다. 다음이 성립한다.

1. (한 기약 다항식에서) $p \in K[t]$가 모닉 기약이고, $t$가 지수형이면 $p \ne t$라 하자. $h = 0$이거나 $\operatorname{ord}_p(h) \ge -1$이라 하자.
   - (i) $v$는 $p$에서 극이 없다.
   - (ii) $h - e\dfrac{p'}{p}$이 $p$에서 극이 없는 $e \in K$가 정확히 하나 있고, $e = \sum_{i=1}^{r} \operatorname{ord}_p(u_i) \cdot c_i$이다.
   - (iii) $h$가 $p$에서 극이 없고 $c_1, \dots, c_r$이 유리수 위에서 일차독립이면, 모든 $i$에서 $\operatorname{ord}_p(u_i) = 0$이다.
2. (로그형) $t$가 로그형이고 $h \in K[t]$라 하자. 그러면 $v \in K[t]$이다. $c_1, \dots, c_r$이 유리수 위에서 일차독립이면 모든 $u_i \in K$이다.
3. (지수형) $t$가 지수형이고 $h \in K[t, t^{-1}]$이라 하자. 그러면 $v \in K[t, t^{-1}]$이다. $c_1, \dots, c_r$이 유리수 위에서 일차독립이면 모든 $i$에서 $u_i = a_it^{\nu_i}$인 $a_i \in K$, $a_i \ne 0$과 정수 $\nu_i$가 있다.
4. (계수가 상수일 때) $c_1, \dots, c_r \in C$라 하자. 유리수 위에서 일차독립이라고 가정하지 않는다.
   - (i) $t$가 로그형이고 $h \in K[t]$이면, 정수 $s \ge 0$과 $d_1, \dots, d_s \in C$와 $0$이 아닌 $a_1, \dots, a_s \in K$가 있어
     $$
     h = \sum_{j=1}^{s} d_j\frac{a_j'}{a_j} + v'
     $$
     이고 $v \in K[t]$이다.
   - (ii) $t$가 지수형이고 $h \in K[t, t^{-1}]$이면, 정수 $s \ge 0$과 $d_1, \dots, d_s, e \in C$와 $0$이 아닌 $a_1, \dots, a_s \in K$가 있어
     $$
     h = \sum_{j=1}^{s} d_j\frac{a_j'}{a_j} + eb + v'
     $$
     이고 $v \in K[t, t^{-1}]$이다. $h$와 $v$의 $t^k$의 계수를 $h_k$, $v_k$라 하면, $k \ne 0$인 모든 정수 $k$에서 $h_k = v_k' + k \cdot bv_k$이다.
5. (밑체로 내리기) $c_1, \dots, c_r \in C$이고 $h \in K$이면, 정수 $s \ge 0$과 $d_1, \dots, d_s, c \in C$와 $0$이 아닌 $a_1, \dots, a_s \in K$와 $a \in K$가 있어
   $$
   h = \sum_{j=1}^{s} d_j\frac{a_j'}{a_j} + cb + a'
   $$
   이다. $t$가 지수형이면 $v \in K$이고 $a = v$로 잡을 수 있다.
:::

:::english
Let $K$ be a differential field of characteristic $0$ and $C = \operatorname{Const}(K)$. Let $t$ be a logarithmic element or an exponential element over $K$ such that $K(t)$ has no new constants. Put $b = t'$ in the logarithmic case and $b = \dfrac{t'}{t}$ in the exponential case (if $t$ were both, there would be new constants, so exactly one case occurs). Let $r \ge 0$, $c_1, \dots, c_r \in K$ and $u_1, \dots, u_r, v \in K(t)$ with all $u_i \ne 0$. Put
$$
h = \sum_{i=1}^{r} c_i\frac{u_i'}{u_i} + v'.
$$
The following hold.

1. (At one irreducible polynomial) Let $p \in K[t]$ be monic irreducible, with $p \ne t$ if $t$ is exponential. Suppose $h = 0$ or $\operatorname{ord}_p(h) \ge -1$.
   - (i) $v$ has no pole at $p$.
   - (ii) There is exactly one $e \in K$ such that $h - e\dfrac{p'}{p}$ has no pole at $p$, namely $e = \sum_{i=1}^{r} \operatorname{ord}_p(u_i) \cdot c_i$.
   - (iii) If $h$ has no pole at $p$ and $c_1, \dots, c_r$ are linearly independent over the rationals, then $\operatorname{ord}_p(u_i) = 0$ for every $i$.
2. (Logarithmic) Let $t$ be logarithmic and $h \in K[t]$. Then $v \in K[t]$. If $c_1, \dots, c_r$ are linearly independent over the rationals, then all $u_i \in K$.
3. (Exponential) Let $t$ be exponential and $h \in K[t, t^{-1}]$. Then $v \in K[t, t^{-1}]$. If $c_1, \dots, c_r$ are linearly independent over the rationals, then for every $i$ we have $u_i = a_it^{\nu_i}$ with $a_i \in K$, $a_i \ne 0$, and an integer $\nu_i$.
4. (Constant coefficients) Let $c_1, \dots, c_r \in C$. Independence over the rationals is not assumed.
   - (i) If $t$ is logarithmic and $h \in K[t]$, there are an integer $s \ge 0$, $d_1, \dots, d_s \in C$ and nonzero $a_1, \dots, a_s \in K$ such that
     $$
     h = \sum_{j=1}^{s} d_j\frac{a_j'}{a_j} + v'
     $$
     and $v \in K[t]$.
   - (ii) If $t$ is exponential and $h \in K[t, t^{-1}]$, there are an integer $s \ge 0$, $d_1, \dots, d_s, e \in C$ and nonzero $a_1, \dots, a_s \in K$ such that
     $$
     h = \sum_{j=1}^{s} d_j\frac{a_j'}{a_j} + eb + v'
     $$
     and $v \in K[t, t^{-1}]$. If $h_k$ and $v_k$ are the coefficients of $t^k$ in $h$ and $v$, then $h_k = v_k' + k \cdot bv_k$ for every integer $k \ne 0$.
5. (Descent to the base field) If $c_1, \dots, c_r \in C$ and $h \in K$, there are an integer $s \ge 0$, $d_1, \dots, d_s, c \in C$, nonzero $a_1, \dots, a_s \in K$ and $a \in K$ such that
   $$
   h = \sum_{j=1}^{s} d_j\frac{a_j'}{a_j} + cb + a'.
   $$
   If $t$ is exponential, then $v \in K$ and one may take $a = v$.
:::

## 직관

극에는 두 종류가 있습니다. 로그 미분 $\dfrac{u'}{u}$의 극은 언제나 단순극이고, 극이 있는 원소를 미분하면 극이 이중 이상이 됩니다. 두 종류는 서로를 지울 수 없습니다. 그래서 합 $h$에 극이 없으면 $v$에도 극이 없고, 로그 미분들의 단순극은 자기들끼리 지워져야 합니다. 계수가 유리수 위에서 일차독립이면 그것도 불가능하므로 $u_i$에는 영점도 극도 없습니다.

남는 것은 $t$의 다항식뿐입니다. 지수형에서는 $t$ 자신이 예외입니다. $\dfrac{t'}{t} = b$에는 극이 없어서 $u_i$에 $t$의 거듭제곱이 남을 수 있습니다. 그것이 (4)의 (ii)에 $eb$라는 항으로 나타납니다.

(5)는 이 단계를 한 번 내려가는 꼴로 적은 것입니다. $b$는 로그를 붙였다면 $\dfrac{u'}{u}$이고 지수를 붙였다면 $u'$이므로, 어느 쪽이든 $cb$는 $K$ 안의 식에 들어맞습니다.

## 증명

:::idea
$p \nmid p'$이면 미분은 극의 위수를 정확히 하나 올리고 로그 미분의 극은 단순극이다. 두 사실을 모든 기약 다항식에서 비교한다. 계수가 상수인 경우에는 먼저 계수를 유리수 위에서 일차독립인 것으로 바꾼다.
:::

:::hint
$v$가 $p$에서 극이 있다면 $v'$의 $p$에서의 차수는 얼마 이하입니까? $h - v'$은 로그 미분의 합입니다. 그 차수는 얼마 이상입니까?
:::

:::hint
(5)의 로그형에서는 $v \in K[t]$이고 $v' \in K$입니다. 새 상수가 없을 때 그런 $v$는 어떤 꼴이었습니까?
:::

:::proof
$t$가 로그형이면서 지수형이라 하자. $t' \ne 0$이면 $t = t'\bigl(\frac{t'}{t}\bigr)^{-1} \in K$가 되어 모순이므로 $t' = 0$이고, $t$가 새 상수가 되어 가정에 어긋난다. 따라서 둘 가운데 하나만 성립한다.

어느 경우에나 $t' \in K[t]$이므로 기약 다항식에서의 차수와 로그 미분의 (3), (4)를 쓸 수 있다. $p$가 (1)의 것이면 로그형 원소와 지수형 원소의 (1)의 (iii)과 (2)의 (iii)에 의해 $p \nmid p'$이다. $\sigma = \sum_{i=1}^{r} c_i\frac{u_i'}{u_i}$로 두면 $h = \sigma + v'$이다.

**1.** 기약 다항식에서의 차수와 로그 미분의 (4)에 의해, $e = \sum_{i=1}^{r} \operatorname{ord}_p(u_i) \cdot c_i$로 두면 $\sigma = e\frac{p'}{p} + h_0$이고 $h_0$은 $p$에서 극이 없으며, $\sigma$는 $0$이거나 $\operatorname{ord}_p(\sigma) \ge -1$이다.

(i) $v$가 $p$에서 극이 있다고 하자. 같은 항목의 (3)의 (ii)에 의해 $v' \ne 0$이고 $\operatorname{ord}_p(v') \le -2$이다. 그런데 $v' = h - \sigma$이고 $h$와 $\sigma$는 각각 $0$이거나 차수가 $-1$ 이상이므로, 같은 항목의 (1)의 (ii)에 의해 $\operatorname{ord}_p(v') \ge -1$이다. 모순이다.

(ii) $v$가 $p$에서 극이 없으므로 같은 항목의 (3)의 (i)에 의해 $v'$도 그렇다. $h - e\frac{p'}{p} = h_0 + v'$이므로 같은 항목의 (1)의 (iii)에 의해 이것은 $p$에서 극이 없다. $e_1 \in K$에서 $h - e_1\frac{p'}{p}$도 $p$에서 극이 없으면 $(e - e_1)\frac{p'}{p}$이 $p$에서 극이 없다. $e \ne e_1$이면 $\operatorname{ord}_p\bigl((e - e_1)\frac{p'}{p}\bigr) = -1$이므로 모순이다. 따라서 $e_1 = e$이다.

(iii) $h$가 $p$에서 극이 없으면 (ii)의 조건이 $0$에서 성립하므로 $e = 0$이다. 계수가 유리수 위에서 일차독립이므로 모든 $\operatorname{ord}_p(u_i) = 0$이다.

**2.** 기약 다항식에서의 차수와 로그 미분의 (2)의 (i)에 의해 $h$는 모든 모닉 기약 $p$에서 극이 없다. (1)의 (i)에 의해 $v$도 그러므로 같은 (2)의 (i)에 의해 $v \in K[t]$이다. 계수가 유리수 위에서 일차독립이면 (1)의 (iii)에 의해 모든 $p$에서 $\operatorname{ord}_p(u_i) = 0$이고, 같은 항목의 (2)의 (ii)에 의해 $u_i \in K$이다.

**3.** 로그형 원소와 지수형 원소의 (2)의 (i)에 의해 $h$는 $t$가 아닌 모든 모닉 기약 $p$에서 극이 없다. (1)의 (i)에 의해 $v$도 그러므로 $v \in K[t, t^{-1}]$이다. 계수가 유리수 위에서 일차독립이면 (1)의 (iii)에 의해 $t$가 아닌 모든 $p$에서 $\operatorname{ord}_p(u_i) = 0$이고, 기약 다항식에서의 차수와 로그 미분의 (2)의 (iii)에 의해 $u_i = a_it^{\nu_i}$이다.

**4.** 로그 미분의 합의 계수를 고르기의 (2)를 미분체 $K(t)$의 원소 $c_i$, $u_i$에 쓰면, 유리수 위에서 일차독립인 $d_1, \dots, d_s$와 $0$이 아닌 $w_1, \dots, w_s \in K(t)$가 있어 $\sigma = \sum_{j=1}^{s} d_j\frac{w_j'}{w_j}$이고, $C$가 모든 $c_i$를 원소로 갖는 부분체이므로 $d_j \in C$이다. $h = \sum_{j=1}^{s} d_j\frac{w_j'}{w_j} + v'$에 (2)나 (3)을 쓴다.

(i) (2)에 의해 $w_j \in K$이고 $v \in K[t]$이다. $a_j = w_j$로 둔다.

(ii) (3)에 의해 $w_j = a_jt^{\nu_j}$이고 $v \in K[t, t^{-1}]$이다. 환의 미분의 (3)에 의해 $\frac{w_j'}{w_j} = \frac{a_j'}{a_j} + \nu_j \cdot b$이므로 $e = \sum_{j=1}^{s} \nu_j \cdot d_j \in C$로 두면 식을 얻는다. 식에서 $v'$이 아닌 항은 모두 $K$에 속하므로, $k \ne 0$이면 $h$와 $v'$의 $t^k$의 계수가 같다. 로그형 원소와 지수형 원소의 (2)의 (i)에 의해 $v'$의 $t^k$의 계수는 $v_k' + k \cdot bv_k$이다.

**5.** $h \in K$이면 (4)를 쓸 수 있다. 로그형이면 (4)의 (i)에서 $v' = h - \sum_{j} d_j\frac{a_j'}{a_j} \in K$이므로, 로그형 원소와 지수형 원소의 (1)의 (ii)에 의해 $v = ct + a$인 $c \in C$와 $a \in K$가 있고 $v' = cb + a'$이다. 지수형이면 (4)의 (ii)에서 $v' \in K$이므로 같은 항목의 (2)의 (ii)에 의해 $v \in K$이다. $c = e$, $a = v$로 둔다.
:::

## 예시와 반례

:::example[로그를 붙인 체에서]
$K = \mathbb{C}(z)$이고 $t' = \dfrac{1}{z}$인 로그형 원소 $t$를 붙인 체에는 새 상수가 없습니다. $v = zt$이면 $v' = t + 1 \in K[t]$입니다. $h = t$라면 $h = v' - 1 = (zt - z)'$이고, (2)가 말하는 대로 $zt - z$는 $t$의 다항식입니다. $\log x$의 원시함수가 $x\log x - x$라는 익숙한 계산입니다.
:::

:::example[지수를 붙인 체에서 계수끼리 비교하기]
$K = \mathbb{C}(z)$이고 $\dfrac{t'}{t} = 1$인 지수형 원소 $t$를 붙인 체에는 새 상수가 없습니다. $h = zt$가 $\sum c_i\dfrac{u_i'}{u_i} + v'$($c_i \in \mathbb{C}$)이면 (4)의 (ii)에서 $t$의 계수를 비교해 $z = v_1' + v_1$, $v_1 \in \mathbb{C}(z)$를 얻습니다. $v_1 = z - 1$이 해이고, 실제로 $\bigl((z - 1)t\bigr)' = zt$입니다. 적분 문제가 밑체의 일차 미분방정식으로 바뀌었습니다.
:::

:::counterexample[새 상수가 있으면 v 에 극이 있을 수 있다]
$K_0 = \mathbb{C}(z)$ 위의 $t_1$, $t_2$의 유리함수체에 $t_1' = t_2' = \dfrac{1}{z}$인 미분을 주고 $K = K_0(t_1)$, $t = t_2$라 합시다. $t$는 $K$ 위의 로그형 원소이지만 $p = t - t_1$이 $p' = 0$이므로 새 상수입니다. $v = \dfrac{1}{p}$이고 $r = 0$이면 $h = v' = 0 \in K[t]$인데 $v \notin K[t]$입니다. $r = 1$, $c_1 = 1$, $u_1 = p$, $v = 0$이면 $h = 0$이고 $c_1$은 유리수 위에서 일차독립이지만 $u_1 \notin K$입니다. (2)의 두 결론이 모두 거짓이 됩니다.
:::

:::counterexample[계수가 유리수 위에서 일차독립이 아닐 때의 u]
위의 첫 예의 체에서 $c_1 = c_2 = 1$, $u_1 = t$, $u_2 = t^{-1}$, $v = 0$이면 $h = 0$이지만 $u_1$, $u_2$는 $K$의 원소가 아닙니다. (2)의 둘째 결론에는 일차독립이 필요합니다. (4)는 $u_i$가 $K$에 속한다고 하지 않고, $K$의 다른 원소 $a_j$로 바꿔 쓸 수 있다고만 합니다.
:::

## 확인 질문

:::check[r = 0 이면 이 정리는 무엇을 말하는가?]
$v'$이 $t$의 다항식이면(지수형에서는 $K[t, t^{-1}]$에 속하면) $v$도 그렇다는 것입니다. 빈 열은 유리수 위에서 일차독립이므로 가정은 저절로 성립합니다. (5)에서는 $v' \in K$이면 $v' = cb + a'$이라는 것이 됩니다.
:::

:::check[지수형에서 p = t 를 뺀 까닭은 무엇인가?]
$\dfrac{t'}{t} = b$가 $K$의 원소여서 $t$에서 극이 없기 때문입니다. $v = t^{-1}$은 $t$에서 극이 있지만 $v' = -bt^{-1}$은 극의 위수가 그대로 $1$이고, $u = t$의 로그 미분에는 극이 없습니다. 그래서 (1)의 (i)과 (iii)이 $p = t$에서는 거짓일 수 있습니다.
:::
