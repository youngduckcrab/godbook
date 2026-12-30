---
title: 극한 번호 알레프의 공종도
title_en: "Cofinality of Alephs with Limit Index"
aliases: [정규함수와 공종도, 알레프 오메가의 공종도, cofinality of aleph_omega]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "정규함수가 극한에서 공종도를 바꾸지 않는다는 것을 증명한다. 이로부터 극한 서수 λ 에서 ℵ_λ 의 공종도가 λ 의 공종도라는 것과, ℵ_ω 가 있으면 특이 기수라는 것을 얻고, 서수의 합과 곱의 공종도를 계산한다."
requires: [cofinality, regular-and-singular-cardinals, normal-functions-on-well-ordered-sets, aleph-numbers, order-type-in-a-hartogs-set, well-ordered-set, successor-limit-and-supremum-of-ordinals, finite-ordinals-and-omega, self-pairing-set, ordinal-addition, ordinal-multiplication, cofinality-by-cofinal-functions, laws-of-ordinal-addition]
sources:
  - ref: mathlib4-set-theory
    loc: "cof_map_of_isNormal, cof_add, cof_mul, cof_omega, SetTheory/Cardinal/Cofinality/Ordinal.lean:211, 317, 324, 336; isSingular_aleph_iff, isSingular_aleph_omega0, SetTheory/Cardinal/Regular.lean:297, 307"
    checked: original
    note: "차례로 (1), (3)의 (i), (3)의 (ii), (2)의 (i), (2)의 (ii)와 (iii)에 대응한다. 출처에서는 ℵ_ω 가 언제나 있다. 여기서는 ℵ_ω 가 H(X) 에 있다는 것을 가정으로 두었다."
  - ref: afp-cofinality-delta-system
    loc: "cf_Aleph_Limit, Cofinality.thy:1145"
    checked: original
    note: "극한 서수를 번호로 갖는 알레프의 공종도가 번호의 공종도라는 정리이다. (2)의 (i)에 대응한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\operatorname{cf}_X(W)$와 $\operatorname{cf}(\alpha)$는 [[cofinality|공종도]]의 것이고, 특이 기수는 [[regular-and-singular-cardinals|정칙과 특이]], 정규함수는 [[normal-functions-on-well-ordered-sets|정규함수]], $\aleph_\lambda$와 $D_X$는 [[aleph-numbers|알레프]]의 것이다. $H(X)_{\prec \alpha}$는 [[order-type-in-a-hartogs-set|순서형과 서수]], 극한 원소는 [[well-ordered-set|정렬집합]], 극한 서수는 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]], $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것이다. $X$는 집합이다. 다음이 성립한다.

1. (정규함수의 값) $W$, $V$가 정렬집합이고 $F : W \to V$가 정규함수이며 $a$가 $W$의 극한 원소라 하자. $|V_{\prec F(a)}| \le |X|$이면 $|W_{\prec a}| \le |X|$이고
   $$
   \operatorname{cf}_X(V_{\prec F(a)}) = \operatorname{cf}_X(W_{\prec a})
   $$
   이다. 특히 $F : H(X) \to H(X)$가 정규함수이고 $\alpha \in H(X)$가 극한 서수이면 $\operatorname{cf}(F(\alpha)) = \operatorname{cf}(\alpha)$이다.
2. (극한 번호의 알레프) $\lambda \in D_X$가 극한 서수라 하자.
   - (i) $\operatorname{cf}(\aleph_\lambda) = \operatorname{cf}(\lambda)$이다.
   - (ii) $\lambda \prec \aleph_\lambda$이면 $\aleph_\lambda$는 특이 기수이다.
   - (iii) $\omega \in D_X$이면, 곧 $\aleph_\omega$가 $H(X)$에 있으면, $\operatorname{cf}(\aleph_\omega) = \omega$이고 $\aleph_\omega$는 특이 기수이다.

   이 항목은 $\aleph_\omega$가 $H(X)$에 있는 $X$가 있다고 말하지 않는다.
3. (합과 곱의 공종도) $X$가 [[self-pairing-set|짝지을 수 있는 집합]]이고 $\alpha, \beta \in H(X)$라 하자. 합과 곱은 [[ordinal-addition|서수의 합]]과 [[ordinal-multiplication|서수의 곱]]의 것이다.
   - (i) $\beta \ne 0$이면 $\operatorname{cf}(\alpha + \beta) = \operatorname{cf}(\beta)$이다.
   - (ii) $\alpha \ne 0$이고 $\beta$가 극한 서수이면 $\operatorname{cf}(\alpha\beta) = \operatorname{cf}(\beta)$이다.
   - (iii) $\alpha \ne 0$이면 $\operatorname{cf}(\alpha(\beta + 1)) = \operatorname{cf}(\alpha)$이다.
:::

:::english
$\operatorname{cf}_X(W)$, $\operatorname{cf}(\alpha)$, singular cardinals, normal functions, $\aleph_\lambda$, $D_X$, $H(X)_{\prec \alpha}$, limit elements, limit ordinals and $\omega$ are as in the earlier entries, and $X$ is a set. The following hold.

1. (Values of normal functions) Let $W$ and $V$ be well-ordered sets, $F : W \to V$ a normal function and $a$ a limit element of $W$. If $|V_{\prec F(a)}| \le |X|$, then $|W_{\prec a}| \le |X|$ and
   $$
   \operatorname{cf}_X(V_{\prec F(a)}) = \operatorname{cf}_X(W_{\prec a}).
   $$
   In particular, if $F : H(X) \to H(X)$ is a normal function and $\alpha \in H(X)$ is a limit ordinal, then $\operatorname{cf}(F(\alpha)) = \operatorname{cf}(\alpha)$.
2. (Alephs with limit index) Let $\lambda \in D_X$ be a limit ordinal.
   - (i) $\operatorname{cf}(\aleph_\lambda) = \operatorname{cf}(\lambda)$.
   - (ii) If $\lambda \prec \aleph_\lambda$, then $\aleph_\lambda$ is a singular cardinal.
   - (iii) If $\omega \in D_X$, that is, if $\aleph_\omega$ is in $H(X)$, then $\operatorname{cf}(\aleph_\omega) = \omega$ and $\aleph_\omega$ is a singular cardinal.

   This entry does not assert that there is a set $X$ for which $\aleph_\omega$ is in $H(X)$.
3. (Cofinality of sums and products) Let $X$ be a self-pairing set and $\alpha, \beta \in H(X)$. Sums and products are those of the entries on ordinal addition and ordinal multiplication.
   - (i) If $\beta \ne 0$, then $\operatorname{cf}(\alpha + \beta) = \operatorname{cf}(\beta)$.
   - (ii) If $\alpha \ne 0$ and $\beta$ is a limit ordinal, then $\operatorname{cf}(\alpha\beta) = \operatorname{cf}(\beta)$.
   - (iii) If $\alpha \ne 0$, then $\operatorname{cf}(\alpha(\beta + 1)) = \operatorname{cf}(\alpha)$.
:::

## 직관

정규함수는 극한에서 새로 뛰지 않으므로, $F(a)$에 아래에서 다가가는 일은 $a$에 아래에서 다가가는 일을 $F$로 옮긴 것입니다. $a$에 이르는 걸음이 몇이든 $F(a)$에 이르는 걸음도 그만큼이면 됩니다.

알레프의 번호 매기기가 정규함수라는 것은 이미 보았습니다. 그래서 $\aleph_\omega$는 아무리 커도 $\aleph_0, \aleph_1, \aleph_2, \dots$라는 $\omega$ 걸음으로 다가갈 수 있습니다. 앞의 항목에서 정한 특이 기수가 어떤 것인지를 보여 주는 표준적인 예입니다. 다만 이 강의의 틀에서는 $\aleph_\omega$가 들어갈 만큼 큰 $X$가 있다는 것을 증명하지 않으므로 "그런 $X$가 있으면"이라는 꼴로만 말합니다.

(3)은 줄의 모양으로 바로 보입니다. 줄 $\alpha$ 뒤에 줄 $\beta$를 이어 놓으면 끝에 다가가는 일은 뒤의 줄 $\beta$에서만 일어납니다. $\alpha$를 $\beta$ 번 되풀이한 줄에서는, 번호 $\beta$에 마지막이 없으면 번호를 따라가고 마지막 번호가 있으면 마지막 사본 안에서 끝으로 갑니다.

## 증명

:::idea
$F$를 $a$ 앞으로 제한한 것은 $F(a)$ 앞으로 가는 엄격하게 순서를 지키는 공종 함수입니다. 그런 함수는 공종도를 바꾸지 않습니다.
:::

:::proof
"공종 (n)"은 [[cofinality|공종도]], "알레프 (n)"은 [[aleph-numbers|알레프]]의 번호이다.

**1의 증명.** $F$가 엄격하게 순서를 지키므로 $x \prec a$이면 $F(x) \prec F(a)$이다. 따라서 제한 $F|_{W_{\prec a}}$를 $W_{\prec a}$에서 $V_{\prec F(a)}$로의 함수로 볼 수 있고, 이것은 엄격하게 순서를 지킨다. $v \in V_{\prec F(a)}$라 하자. $F(a)$는 $F(W_{\prec a})$의 가장 작은 상계이므로 $v$는 상계가 아니고, $V$가 전순서집합이므로 $v \prec F(x)$인 $x \prec a$가 있다. 곧 이 함수는 공종 함수이다. [[cofinality-by-cofinal-functions|공종 함수와 공종도]]의 (5)에 의해 $|W_{\prec a}| \le |X|$이고 두 공종도가 같다. 둘째 문장은 $W = V = H(X)$로 둔 것이다. $|H(X)_{\prec F(\alpha)}| \le |X|$는 [[order-type-in-a-hartogs-set|순서형과 서수]]의 (3)이다.

**2의 증명.** (i) 알레프 (5)의 (i)에 의해 $\alpha$에 $\aleph_\alpha$를 대응시키는 함수 $F : D_X \to H(X)$는 정규함수이다. $D_X$는 $H(X)$의 시작 마디이므로(알레프 (1)) $(D_X)_{\prec \lambda} = H(X)_{\prec \lambda}$이고, $\lambda$는 $D_X$의 극한 원소이다. (1)에 의해 $\operatorname{cf}(\aleph_\lambda) = \operatorname{cf}(\lambda)$이다.

(ii) 공종 (3)에 의해 $\operatorname{cf}(\aleph_\lambda) = \operatorname{cf}(\lambda) \preceq \lambda \prec \aleph_\lambda$이므로 $\aleph_\lambda$는 특이 기수이다.

(iii) [[regular-and-singular-cardinals|정칙과 특이]]의 (4)에 의해 $\operatorname{cf}(\omega) = \omega$이므로 (i)에 의해 $\operatorname{cf}(\aleph_\omega) = \omega$이다. $0 \prec \omega$이고 $\aleph_0 = \omega$이므로(알레프 (3)) 알레프 (1)에 의해 $\omega = \aleph_0 \prec \aleph_\omega$이다. (ii)를 쓴다.

**3의 증명.** (i) $\beta$가 다음 서수이고 $\beta = \gamma + 1$이면 서수의 합의 (5)의 (i)에 의해 $\alpha + \beta = (\alpha + \gamma) + 1$이므로 공종 (6)에 의해 두 공종도가 모두 $1$이다. $\beta$가 극한 서수이면, $\beta$에 $\alpha + \beta$를 대응시키는 함수 $H(X) \to H(X)$가 [[laws-of-ordinal-addition|서수의 합의 법칙]]의 (5)에 의해 정규함수이므로 (1)을 쓴다. $\beta \ne 0$이므로 이 두 경우뿐이다.

(ii) $\alpha \ne 0$이면 서수의 곱의 (8)에 의해 $\beta$에 $\alpha\beta$를 대응시키는 함수 $H(X) \to H(X)$는 정규함수이다. (1)을 쓴다.

(iii) 서수의 곱의 (4)의 (i)에 의해 $\alpha(\beta + 1) = \alpha\beta + \alpha$이고, $\alpha \ne 0$이므로 (i)에 의해 그 공종도는 $\operatorname{cf}(\alpha)$이다. $X$는 무한집합이므로 $\beta + 1$은 언제나 있다.
:::

## 예시와 반례

:::example[$\omega \cdot 2$와 $\omega \cdot \omega$]
$X = \mathbb{N}$이라 합시다. $\omega \cdot 2 = \omega(1 + 1)$이므로 (3)의 (iii)에 의해 $\operatorname{cf}(\omega \cdot 2) = \operatorname{cf}(\omega) = \omega$입니다. $\operatorname{cf}(2) = 1$이므로 (ii)에서 $\beta$가 극한 서수라는 조건은 필요합니다. $\omega \cdot \omega$의 공종도는 (ii)에 의해 $\omega$입니다.
:::

:::example[비가산이지만 공종도가 $\omega$인 서수]
$X$를 $|H(\mathbb{N})| \le |X|$인 짝지을 수 있는 집합이라 하면 $\aleph_1$은 $X$의 서수입니다. (3)의 (i)에 의해 $\operatorname{cf}(\aleph_1 + \omega) = \operatorname{cf}(\omega) = \omega$입니다. $\aleph_1 + \omega$ 앞의 서수는 비가산이지만 $\aleph_1 + 1, \aleph_1 + 2, \dots$로 끝에 다가갑니다. 차례를 바꾸면 $\operatorname{cf}(\omega + \aleph_1) = \operatorname{cf}(\aleph_1)$입니다.
:::

:::counterexample[극한에서 뛰는 함수]
(1)에서 $F$가 정규함수라는 조건을 "엄격하게 순서를 지키는 함수"로 바꾸면 성립하지 않습니다. $H(\mathbb{N})$의 서수에 대하여 $W = \{\beta : \beta \preceq \omega\}$, $V = \{\beta : \beta \preceq \omega + 1\}$이라 하고, $\beta \prec \omega$이면 $F(\beta) = \beta$, $F(\omega) = \omega + 1$이라 합시다. $F$는 엄격하게 순서를 지키지만 $F(\omega)$는 앞의 값들의 상한 $\omega$보다 큽니다. $\operatorname{cf}(\omega) = \omega$이고 $\operatorname{cf}(\omega + 1) = 1$입니다.
:::

## 확인 질문

:::check[(1)에서 $a$가 다음 원소이면 어떻게 되는가?]
$W_{\prec a}$에 최대 원소가 있어 공종도가 $1$이지만 $F(a)$는 극한 원소일 수 있으므로 등식이 깨질 수 있습니다. $F(\beta) = \omega \cdot \beta$로 정한 정규함수 $F : H(\mathbb{N}) \to H(\mathbb{N})$에서 $F(1) = \omega$이고, $\operatorname{cf}(1) = 1$이지만 $\operatorname{cf}(\omega) = \omega$입니다.
:::

:::check[$\lambda \in D_X$가 극한 서수이고 $\aleph_\lambda$가 정칙 기수이면 $\lambda$에 대하여 무엇을 알 수 있는가?]
$\lambda = \aleph_\lambda$입니다. [[aleph-numbers|알레프]]의 (6)에 의해 $\lambda \preceq \aleph_\lambda$인데 $\lambda \prec \aleph_\lambda$이면 (2)의 (ii)에 의해 특이 기수이기 때문입니다. 이 답은 그런 $\lambda$가 있다는 말이 아닙니다.
:::
