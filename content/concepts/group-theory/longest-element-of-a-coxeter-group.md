---
title: 콕세터 군의 가장 긴 원소
title_en: The Longest Element of a Finite Coxeter Group
aliases: [가장 긴 원소, 유한 콕세터 군의 가장 긴 원소, longest element, longest element of a Coxeter group]
kind: theorem
field: group-theory
msc: ["20F55"]
level: undergrad
summary: "콕세터 군이 유한한 것은 어느 생성원을 곱해도 길이가 줄어드는 원소가 있다는 것과 같다. 그런 원소는 하나뿐이고 모든 양근을 음근으로 보내며, 길이는 양근의 수이다. 이 원소를 곱하면 다른 원소의 길이가 거꾸로 뒤집힌다."
requires: [standard-parabolic-subgroup, minimal-coset-representatives, length-and-positive-roots, root-system-of-a-coxeter-group, geometric-form-of-a-coxeter-matrix, reflections-and-strong-exchange, coxeter-system, left-coset, maximum-of-finite-set, subset-of-finite-set, injective-surjective-bijective, finite-set, number-of-elements-is-unique]
proof: full
sources:
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "9 Cosets of parabolic subgroups, Lemma 9.8, p.40–41; 11.1, 11.2, p.50"
    checked: original
    note: "(5)가 Lemma 9.8 의 (a)와 11.1, (3)과 (4)의 켤레에 관한 부분이 11.2 이다. 출처는 가장 긴 표현의 글자를 바꾸어 증명하고, 유한하다는 것은 브루하트 순서로 보인다. 이 항목은 뒤집히는 양근을 세어 증명한다. 가장 긴 원소가 자기 자신의 역원이라는 것도 11.2 에 있다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.3절, p.20; Example 2.3.3, p.21"
    checked: original
    note: "유한 콕세터 군에 길이의 순서에서 가장 큰 원소가 하나 있다고 적는다. Example 2.3.3 의 S_4 는 예시 '순서를 뒤집는 치환'의 n = 4 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 경계의 경우를 다시 따졌다. 자기 검토에서 계수가 2 인 근계만의 진술을 아무 계수에 인용한 곳, 출처의 절 번호, 근거 없이 쓴 판정법을 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 계는 [[coxeter-system|콕세터 계]], 단순근 $\alpha_i$와 $m(i, j)$는 [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]], $\Phi$, $\Phi^+$, $\Phi^-$, $wv$는 [[root-system-of-a-coxeter-group|콕세터 군의 근]], 길이 $\operatorname{len}$은 [[length-and-positive-roots|길이와 뒤집히는 양근]], 반사의 집합 $T$는 [[reflections-and-strong-exchange|콕세터 계의 반사와 강한 교환]]의 것이다. $W_I$는 [[standard-parabolic-subgroup|표준 매개 부분군]], $W^I$는 [[minimal-coset-representatives|매개 부분군의 잉여류와 가장 짧은 대표]]의 것이다. $n$은 $0$ 이상인 정수이고 $(W; s_1, \dots, s_n)$은 크기가 $n$인 콕세터 행렬의 콕세터 계이다.

다음이 성립한다.

1. (**유한할 조건**) 다음 네 조건은 서로 동치이다.
   - (가) $W$는 유한군이다.
   - (나) $\Phi$는 유한집합이다.
   - (다) 모든 $w \in W$에서 $\operatorname{len}(w) \le N$인 자연수 $N$이 있다.
   - (라) 모든 $i$에서 $\operatorname{len}(w_0s_i) < \operatorname{len}(w_0)$인 $w_0 \in W$가 있다.
2. (**가장 긴 원소**) $W$가 유한군이면 (라)의 $w_0$은 하나뿐이다. 이것을 $W$의 **가장 긴 원소**(longest element)라 한다. $w_0^2 = 1$이고 $\{w_0\beta : \beta \in \Phi^+\} = \Phi^-$이며
   $$
   \operatorname{len}(w_0) = |\Phi^+| = |T|
   $$
   이다. 모든 $w \in W$에서 $\operatorname{len}(w) \le \operatorname{len}(w_0)$이고, 등호는 $w = w_0$일 때만 성립한다.
3. (**길이를 뒤집는다**) $W$가 유한군이면 모든 $w \in W$에서
   $$
   \begin{aligned}
   \operatorname{len}(w_0w) &= \operatorname{len}(ww_0) \\
   &= \operatorname{len}(w_0) - \operatorname{len}(w)
   \end{aligned}
   $$
   이다. 따라서
   $$
   \begin{aligned}
   \operatorname{len}(w_0) &= \operatorname{len}(w) + \operatorname{len}(w^{-1}w_0) \\
   &= \operatorname{len}(w_0w^{-1}) + \operatorname{len}(w)
   \end{aligned}
   $$
   이다.
4. (단순근의 자리바꿈) $W$가 유한군이면 모든 $i$에서 $w_0\alpha_i = -\alpha_{\tau(i)}$인 $\{1, \dots, n\}$의 치환 $\tau$가 정확히 하나 있다. $\tau(\tau(i)) = i$, $w_0s_iw_0 = s_{\tau(i)}$이고 모든 $i$, $j$에서 $m(\tau(i), \tau(j)) = m(i, j)$이다.
5. (매개 부분군의 잉여류) $I \subseteq \{1, \dots, n\}$이고 $u \in W^I$라 하자. $W$는 무한군이어도 된다.
   - (i) $W_I$가 유한군이고 $w_I$가 콕세터 계 $W_I$의 가장 긴 원소이면, $uw_I$는 $uW_I$에서 길이가 가장 큰 하나뿐인 원소이고 $\operatorname{len}(uw_I) = \operatorname{len}(u) + \operatorname{len}(w_I)$이다.
   - (ii) $W_I$가 무한군이면 $uW_I$에는 길이가 가장 큰 원소가 없다.
:::

:::english
Coxeter systems, the simple roots $\alpha_i$ and $m(i, j)$, the sets $\Phi$, $\Phi^+$, $\Phi^-$, the notation $wv$, the length $\operatorname{len}$, the set $T$ of reflections, $W_I$ and $W^I$ are as in their entries. $n$ is an integer with $n \ge 0$ and $(W; s_1, \dots, s_n)$ is a Coxeter system of a Coxeter matrix of size $n$.

The following hold.

(1) (**Condition for finiteness**) The following four conditions are equivalent. (a) $W$ is a finite group. (b) $\Phi$ is a finite set. (c) There is a natural number $N$ with $\operatorname{len}(w) \le N$ for all $w \in W$. (d) There is $w_0 \in W$ with $\operatorname{len}(w_0s_i) < \operatorname{len}(w_0)$ for all $i$.

(2) (**The longest element**) If $W$ is a finite group, the element $w_0$ in (d) is unique. It is called the **longest element** of $W$. We have $w_0^2 = 1$, $\{w_0\beta : \beta \in \Phi^+\} = \Phi^-$ and $\operatorname{len}(w_0) = |\Phi^+| = |T|$. For all $w \in W$, $\operatorname{len}(w) \le \operatorname{len}(w_0)$, with equality only for $w = w_0$.

(3) (**It reverses the length**) If $W$ is a finite group then $\operatorname{len}(w_0w) = \operatorname{len}(ww_0) = \operatorname{len}(w_0) - \operatorname{len}(w)$ for all $w \in W$. Hence $\operatorname{len}(w_0) = \operatorname{len}(w) + \operatorname{len}(w^{-1}w_0) = \operatorname{len}(w_0w^{-1}) + \operatorname{len}(w)$.

(4) (Permutation of the simple roots) If $W$ is a finite group, there is exactly one permutation $\tau$ of $\{1, \dots, n\}$ with $w_0\alpha_i = -\alpha_{\tau(i)}$ for all $i$. We have $\tau(\tau(i)) = i$, $w_0s_iw_0 = s_{\tau(i)}$, and $m(\tau(i), \tau(j)) = m(i, j)$ for all $i$, $j$.

(5) (Cosets of parabolic subgroups) Let $I \subseteq \{1, \dots, n\}$ and $u \in W^I$. The group $W$ may be infinite. (i) If $W_I$ is a finite group and $w_I$ is the longest element of the Coxeter system $W_I$, then $uw_I$ is the only element of greatest length in $uW_I$, and $\operatorname{len}(uw_I) = \operatorname{len}(u) + \operatorname{len}(w_I)$. (ii) If $W_I$ is an infinite group, then $uW_I$ has no element of greatest length.
:::

## 직관

줄을 선 사람들이 이웃한 두 사람씩 자리를 바꿉니다. 처음 순서에서 가장 멀리 간 줄은 어떤 줄일까요? 모든 쌍의 앞뒤가 바뀐 줄, 곧 순서를 완전히 뒤집은 줄입니다. 거기서는 이웃한 어느 두 사람을 바꾸어도 처음 순서에 한 걸음 가까워집니다. 이 줄이 가장 긴 원소입니다.

일반적인 콕세터 군에서는 쌍의 자리에 양근이 옵니다. 어느 생성원을 곱해도 길이가 줄어든다는 것은 모든 단순근이 음근으로 넘어갔다는 뜻입니다. 양근은 단순근의 $0$ 이상의 배수의 합이므로 그때 양근은 하나도 남김없이 음근이 됩니다. 그런데 원소 하나가 뒤집는 양근은 언제나 유한 개입니다. 그래서 막다른 곳에 이른 원소가 하나라도 있으면 양근은 유한 개이고 군도 유한합니다. 무한한 콕세터 군에는 막다른 곳이 없습니다.

(3)은 군을 위아래로 뒤집는 거울입니다. 길이가 $k$인 원소와 길이가 $\operatorname{len}(w_0) - k$인 원소는 $w_0$을 곱해 서로 짝지어집니다. 그래서 길이별로 원소를 세어 막대그래프를 그리면 좌우가 대칭입니다.

## 증명

:::idea
모든 것을 양근의 부호로 읽습니다. (라)의 원소는 양근을 모두 음근으로 보내고, 그런 원소가 둘 있으면 하나의 역원과 다른 하나의 곱은 양근을 하나도 뒤집지 않으므로 $1$입니다. (3)은 $w_0w$가 뒤집는 양근이 $w$가 뒤집지 않는 양근이라는 것입니다.
:::

:::hint
$w_0\alpha_i$가 모두 음근이면 $w_0\beta$($\beta \in \Phi^+$)의 계수의 부호는 무엇인가요? $w_0$이 뒤집는 양근의 수는 유한합니다.
:::

:::hint
(4)에서는 (3)을 두 번 써서 $w_0s_iw_0$의 길이를 구하세요.
:::

:::proof
**(1)** (가)이면 길이의 집합이 유한집합이므로 최댓값이 있고([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)) (다)이다. (다)를 가정하자. 길이는 모두 $0$ 이상 $N$ 이하인 정수이므로 길이의 집합은 공집합이 아닌 유한집합이고 최댓값이 있다. 길이가 가장 큰 $w_0$에서는 $\operatorname{len}(w_0s_i) \le \operatorname{len}(w_0)$이고 두 길이는 $1$만큼 다르므로(길이와 뒤집히는 양근의 (1)의 (iii)) (라)이다. (라)를 가정하자. 길이와 뒤집히는 양근의 (2)에 의해 모든 $i$에서 $w_0\alpha_i \in \Phi^-$이다. $\beta \in \Phi^+$는 $\alpha_1, \dots, \alpha_n$의 $0$ 이상의 계수로 된 일차결합이므로 근 $w_0\beta$의 계수는 모두 $0$ 이하이고 $w_0\beta \in \Phi^-$이다. 곧 $w_0$이 뒤집는 양근 전체가 $\Phi^+$이므로 길이와 뒤집히는 양근의 (3)에 의해 $\Phi^+$는 유한집합이다. $\Phi^- = \{-\beta : \beta \in \Phi^+\}$이므로 $\Phi$도 유한집합이고 (나)이다. (나)이면 (가)라는 것은 콕세터 군의 근의 (4)이다.

**(2)** $W$가 유한군이고 $w_0$이 (라)의 원소라 하자. (1)의 증명에서 $w_0\Phi^+ \subseteq \Phi^-$이다. $\Phi^+$와 $\Phi^-$는 원소의 개수가 같은 유한집합이고 $w_0$은 $\Phi$ 위에서 단사이므로 $w_0\Phi^+ = \Phi^-$이고, $-1$을 곱하면 $w_0\Phi^- = \Phi^+$이다. $w_0'$도 (라)의 원소이면 $w_0'\Phi^+ = \Phi^-$이고 $w_0^{-1}\Phi^- = \Phi^+$이므로 $w_0^{-1}w_0'$은 어느 양근도 뒤집지 않는다. 길이와 뒤집히는 양근의 (3)에 의해 $w_0^{-1}w_0' = 1$, 곧 $w_0' = w_0$이다. 또 $w_0^{-1}\Phi^+ = \Phi^-$이므로 모든 $i$에서 $w_0^{-1}\alpha_i \in \Phi^-$이고 $w_0^{-1}$도 (라)의 원소이다. 따라서 $w_0^{-1} = w_0$이다.

길이와 뒤집히는 양근의 (3)에 의해 $\operatorname{len}(w_0) = |\Phi^+|$이고 이것은 콕세터 계의 반사와 강한 교환의 (1)에 의해 $|T|$와 같다. $w \in W$가 뒤집는 양근의 집합은 $\Phi^+$의 부분집합이므로 $\operatorname{len}(w) \le |\Phi^+|$이고, 등호가 성립하면 $w$는 모든 양근을 뒤집으므로([[subset-of-finite-set|유한집합의 부분집합]]의 (2)) (라)의 원소, 곧 $w_0$이다.

**(3)** $\beta \in \Phi^+$라 하자. $w_0\Phi^+ = \Phi^-$이고 $w_0\Phi^- = \Phi^+$이므로 $w_0w\beta \in \Phi^-$인 것은 정확히 $w\beta \in \Phi^+$일 때이다. 곧 $w_0w$가 뒤집는 양근은 $w$가 뒤집지 않는 양근 전체이므로 $\operatorname{len}(w_0w) = |\Phi^+| - \operatorname{len}(w)$이다. 이것을 $w^{-1}$에 쓰면 $ww_0 = (w_0w^{-1})^{-1}$이므로 $\operatorname{len}(ww_0) = \operatorname{len}(w_0) - \operatorname{len}(w)$이다. 이 두 식을 $w^{-1}$에 쓰고 $\operatorname{len}(w^{-1}) = \operatorname{len}(w)$를 쓰면 마지막 두 등식이 나온다.

**(4)** (3)에 의해 $\operatorname{len}(w_0s_i) = \operatorname{len}(w_0) - 1$이고 $\operatorname{len}(w_0s_iw_0) = \operatorname{len}(w_0) - \operatorname{len}(w_0s_i) = 1$이다. 따라서 $w_0s_iw_0 = s_j$인 $j$가 있다. $w_0^{-1} = w_0$이므로 콕세터 군의 근의 (5)에 의해 $s_j = s_{w_0\alpha_i} = s_{-w_0\alpha_i}$이다. $-w_0\alpha_i$와 $\alpha_j$는 양근이고 반사가 같으므로 콕세터 계의 반사와 강한 교환의 (1)에 의해 $-w_0\alpha_i = \alpha_j$이다. 이 $j$는 $i$마다 하나이므로 $\tau(i) = j$로 둔다. $w_0$을 한 번 더 작용시키면 $\alpha_i = -w_0\alpha_{\tau(i)} = \alpha_{\tau(\tau(i))}$이므로 $\tau(\tau(i)) = i$이고 $\tau$는 치환이다. $i \ne j$이면 $s_{\tau(i)}s_{\tau(j)} = w_0(s_is_j)w_0^{-1}$의 위수는 $s_is_j$의 위수와 같으므로, 콕세터 행렬의 쌍선형 형식과 기하 표현의 (5)에 의해 $m(\tau(i), \tau(j)) = m(i, j)$이다. $i = j$이면 양변이 $1$이다.

**(5)** 매개 부분군의 잉여류와 가장 짧은 대표의 (2)에 의해 $v \in W_I$이면 $\operatorname{len}(uv) = \operatorname{len}(u) + \operatorname{len}(v)$이다. 표준 매개 부분군의 (1)과 (2)에 의해 $W_I$는 콕세터 계이고 그 길이는 $\operatorname{len}$과 같다. $W_I$가 유한군이면 (2)를 $W_I$에 써서 $\operatorname{len}(v)$가 $v = w_I$에서만 가장 크므로 (i)이다. $W_I$가 무한군이면 (1)을 $W_I$에 써서 $\operatorname{len}(v)$($v \in W_I$)가 어떤 자연수로도 위에서 막히지 않으므로 (ii)이다.
:::

## 예시와 반례

:::example[순서를 뒤집는 치환]
$S_n$($n \ge 2$)의 생성원 $s_i$를 $i$와 $i + 1$을 바꾸는 호환이라 하면 $w_0$은 $k$를 $n + 1 - k$로 보내는 치환입니다. 길이는 $n(n - 1)/2$입니다. $w_0s_iw_0$은 $n + 1 - i$와 $n - i$를 바꾸는 호환이므로 $\tau(i) = n - i$입니다. $n = 4$이면 $\tau$는 $1$과 $3$을 맞바꾸고 $2$를 그대로 둡니다.
:::

:::example[생성원이 둘인 유한군]
$n = 2$이고 $m = m(1, 2)$가 유한하면 $w_0$은 $s_1$로 시작해 $s_1$과 $s_2$가 번갈아 나오는 $m$개의 곱이고, $s_2$로 시작한 것과 같습니다. $m$이 짝수이면 $w_0 = (s_1s_2)^{m/2}$이고 $s_1$, $s_2$와 교환하므로 $\tau$는 항등치환입니다. $m$이 홀수이면 $w_0s_1 = s_2w_0$이므로 $\tau$는 $1$과 $2$를 맞바꿉니다.
:::

:::counterexample[막다른 곳이 없는 군]
(1)의 (라)는 유한한 군에서만 됩니다. $n = 2$, $m(1, 2) = \infty$이면 $1$이 아닌 원소는 가장 짧은 낱말을 하나만 갖습니다. 그 마지막 글자를 곱하면 짧아지고 다른 글자를 곱하면 길어집니다. 길이는 끝없이 커집니다.
:::

:::counterexample[가장 긴 원소가 언제나 $-1$배인 것은 아니다]
$w_0$이 모든 양근을 음근으로 보낸다고 해서 $w_0v = -v$인 것은 아닙니다. $m(1, 2) = 3$이면 $w_0\alpha_1 = -\alpha_2$입니다. $w_0$이 $V$에서 $-1$배인 것은 정확히 $\tau$가 항등치환일 때입니다.
:::

## 확인 질문

:::check[모든 가장 짧은 낱말은 $w_0$의 가장 짧은 낱말의 앞부분으로 늘릴 수 있는가?]
$W$가 유한군이면 그렇습니다. (3)에 의해 $\operatorname{len}(w) + \operatorname{len}(w^{-1}w_0) = \operatorname{len}(w_0)$입니다. 그러므로 $w$의 가장 짧은 낱말 뒤에 $w^{-1}w_0$의 가장 짧은 낱말을 붙이면 길이가 $\operatorname{len}(w_0)$이고 곱이 $w_0$인 낱말이 됩니다.
:::

:::check[$n = 0$이거나 $n = 1$이면 $w_0$은 무엇인가?]
$n = 0$이면 $W = \{1\}$이고 (라)에는 확인할 $i$가 없으므로 $w_0 = 1$, 길이는 $0 = |\Phi^+|$입니다. $n = 1$이면 $w_0 = s_1$이고 길이는 $1$입니다.
:::
